'use client';

import { useEffect, useRef, useState } from 'react';
import { clamp, prefersReducedMotion } from '@/lib/img';

type Spot = { name: string; place: string; note: string; lat: number; lon: number };

// Places and figures named in Novis Energy's own sector briefs.
const spots: Spot[] = [
  { name: 'Headquarters', place: 'Jabi, Abuja', note: 'Solar, clean mobility and consultancy, run from Abuja.', lat: 9.07, lon: 7.4 },
  { name: 'Wind', place: 'Northern Nigeria', note: 'Nigeria’s most promising wind resource.', lat: 12.2, lon: 8.6 },
  { name: 'Geothermal', place: 'Niger Delta', note: 'Our first planned geothermal plant, to power oil and gas operations.', lat: 5.1, lon: 6.3 },
  { name: 'Waste to energy', place: 'Lagos', note: 'Turning dumpsite methane into power and fuel.', lat: 6.52, lon: 3.38 },
  { name: 'Geothermal', place: 'Kenyan Rift', note: 'About 40% of Kenya’s electricity is geothermal.', lat: -0.9, lon: 36.3 },
  { name: 'Wind', place: 'North African coast', note: 'Some of Africa’s best coastal wind.', lat: 29.5, lon: -9.8 },
];

// A coarse outline of Africa and Madagascar, [lon, lat].
const AFRICA: [number, number][] = [
  [-17.5, 14.7], [-16.7, 19.5], [-17, 21], [-13, 27.7], [-9.8, 30], [-6, 35.8], [-1.9, 35.1], [3, 36.8], [10.2, 37.2],
  [11.1, 35.2], [10.2, 33.8], [15.2, 32.3], [20, 30.9], [25, 31.6], [29.9, 31.3], [32.3, 31.3], [34.2, 31.2], [32.6, 29.9],
  [35.6, 23.9], [37.3, 21], [38.6, 18], [43.3, 12.6], [51.3, 11.8], [51, 10.4], [49, 6], [46, 2], [41.5, -1.7], [40, -3.3],
  [39.3, -6.8], [39.7, -10.2], [40.5, -15], [36.8, -18.5], [35.5, -22], [35.4, -24.2], [32.9, -26.2], [32.4, -28.7],
  [30, -31.3], [27.5, -33.2], [25.6, -33.9], [22, -34.2], [20, -34.8], [18.4, -34.1], [17.9, -32], [16.5, -28.6],
  [15.3, -26.6], [14.5, -22.9], [13.4, -20.8], [11.8, -17.3], [11.7, -15.9], [12.6, -13.1], [13.8, -10.9], [12.3, -6.1],
  [11.9, -5], [9.4, -1.3], [9.3, 0.6], [9.8, 3], [8.5, 4.6], [6.1, 4.3], [4.3, 6.3], [2, 6.3], [-1.7, 4.9], [-4.6, 5.2],
  [-7.6, 4.4], [-9.3, 5.3], [-11.4, 6.9], [-13.2, 8.9], [-15.1, 11], [-16.8, 13.2],
];
const MADAGASCAR: [number, number][] = [
  [44, -25], [47, -25.2], [49.5, -16], [50.4, -15.5], [49.3, -12], [48.2, -13.5], [44.3, -16], [43.3, -22],
];

function inPoly(lon: number, lat: number, poly: [number, number][]) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if (yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

const RAD = Math.PI / 180;
const PITCH_MIN = -35;
const PITCH_MAX = 35;

/** Apple's rubber band: the further past the edge, the less it follows. */
const rubber = (over: number, dim: number, c = 0.55) => (over * dim * c) / (dim + c * Math.abs(over));
/** Distance a flick travels before it stops (Apple's projection, deceleration per ms). */
const project = (v: number, d = 0.996) => ((v / 1000) * d) / (1 - d);

export default function EnergyGlobe() {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [active, setActive] = useState(0);
  const focus = useRef<(i: number) => void>(() => {});

  useEffect(() => {
    const cv = canvas.current;
    const box = wrap.current;
    if (!cv || !box) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    const reduced = prefersReducedMotion();

    // Dots on a Fibonacci sphere, tagged by whether they fall on the continent.
    const N = 7000;
    const pts: { lat: number; lon: number; land: boolean }[] = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const lat = Math.asin(y) / RAD;
      const lon = ((((i * golden) / RAD) % 360) + 540) % 360 - 180;
      pts.push({ lat, lon, land: inPoly(lon, lat, AFRICA) || inPoly(lon, lat, MADAGASCAR) });
    }

    // View state: yaw spins the globe, pitch tilts it. Both are springs we can grab at any time.
    let yaw = -spots[0].lon;
    let pitch = -spots[0].lat * 0.6;
    let vYaw = 0;
    let vPitch = 0;
    let target: { yaw: number; pitch: number } | null = null;
    let dragging = false;
    let idle = 0;
    let W = 0;
    let R = 0;
    let dpr = 1;
    let sel = 0;
    let raf = 0;
    let visible = false;
    let last = performance.now();
    const hist: { x: number; y: number; t: number }[] = [];

    const size = () => {
      const w = box.clientWidth;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      W = w;
      R = w * 0.44;
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(w * dpr);
      cv.style.width = `${w}px`;
      cv.style.height = `${w}px`;
    };

    const proj = (lat: number, lon: number) => {
      const l = (lon + yaw) * RAD;
      const p = lat * RAD;
      const x = Math.cos(p) * Math.sin(l);
      const y = Math.sin(p);
      const z = Math.cos(p) * Math.cos(l);
      const pr = pitch * RAD;
      const y2 = y * Math.cos(pr) - z * Math.sin(pr);
      const z2 = y * Math.sin(pr) + z * Math.cos(pr);
      return { x: W / 2 + x * R, y: W / 2 - y2 * R, z: z2 };
    };

    const draw = (now: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, W);
      // Atmosphere and body.
      const g = ctx.createRadialGradient(W / 2 - R * 0.3, W / 2 - R * 0.35, R * 0.1, W / 2, W / 2, R * 1.08);
      g.addColorStop(0, 'rgba(40, 58, 46, 0.55)');
      g.addColorStop(0.75, 'rgba(18, 24, 20, 0.5)');
      g.addColorStop(1, 'rgba(12, 15, 13, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(W / 2, W / 2, R * 1.08, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(243, 241, 234, 0.12)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(W / 2, W / 2, R, 0, Math.PI * 2);
      ctx.stroke();

      for (const p of pts) {
        const s = proj(p.lat, p.lon);
        if (s.z <= 0.02) continue;
        const depth = 0.35 + 0.65 * s.z;
        ctx.fillStyle = p.land ? `rgba(92, 192, 106, ${(0.35 + 0.65 * depth).toFixed(3)})` : `rgba(243, 241, 234, ${(0.1 * depth).toFixed(3)})`;
        const r = (p.land ? 1.35 : 0.8) * (0.6 + 0.4 * depth) * (W / 560);
        ctx.beginPath();
        ctx.arc(s.x, s.y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Hotspots: pulse rings on the near side, the selected one brighter with a label.
      spots.forEach((sp, i) => {
        const s = proj(sp.lat, sp.lon);
        if (s.z <= 0.05) return;
        const on = i === sel;
        const pulse = reduced ? 0.5 : (now / 1400 + i * 0.17) % 1;
        ctx.strokeStyle = on ? `rgba(244, 177, 74, ${(1 - pulse) * 0.9})` : `rgba(243, 241, 234, ${(1 - pulse) * 0.5})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(s.x, s.y, 4 + pulse * (on ? 22 : 12), 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = on ? '#f4b14a' : 'rgba(243, 241, 234, 0.9)';
        ctx.beginPath();
        ctx.arc(s.x, s.y, on ? 4.5 : 3, 0, Math.PI * 2);
        ctx.fill();
        if (on) {
          const label = sp.place;
          ctx.font = `600 ${Math.max(12, W / 40)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
          const tw = ctx.measureText(label).width;
          const bx = clamp(s.x + 14, 8, W - tw - 28);
          const by = s.y - 30;
          ctx.fillStyle = 'rgba(12, 15, 13, 0.78)';
          ctx.beginPath();
          ctx.roundRect(bx, by, tw + 20, 26, 13);
          ctx.fill();
          ctx.strokeStyle = 'rgba(243, 241, 234, 0.25)';
          ctx.stroke();
          ctx.fillStyle = '#f3f1ea';
          ctx.fillText(label, bx + 10, by + 17.5);
        }
      });
    };

    const step = (now: number) => {
      raf = 0;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!dragging) {
        if (target) {
          // Critically damped spring (no overshoot), response ≈ 0.55 s.
          const w = (2 * Math.PI) / 0.55;
          vYaw += (-w * w * (yaw - target.yaw) - 2 * w * vYaw) * dt;
          vPitch += (-w * w * (pitch - target.pitch) - 2 * w * vPitch) * dt;
          yaw += vYaw * dt;
          pitch += vPitch * dt;
          if (Math.abs(yaw - target.yaw) < 0.02 && Math.abs(vYaw) < 0.5 && Math.abs(pitch - target.pitch) < 0.02) {
            yaw = target.yaw;
            pitch = target.pitch;
            vYaw = vPitch = 0;
            target = null;
          }
        } else {
          // Momentum from a flick decays like scrolling; pitch eases back inside its range.
          const decay = Math.pow(0.996, dt * 1000);
          vYaw *= decay;
          vPitch *= decay;
          yaw += vYaw * dt;
          pitch += vPitch * dt;
          const lim = clamp(pitch, PITCH_MIN, PITCH_MAX);
          if (lim !== pitch) {
            const w = (2 * Math.PI) / 0.4;
            vPitch += (-w * w * (pitch - lim) - 2 * w * vPitch) * dt;
          }
          idle += dt;
          if (!reduced && idle > 2.5 && Math.abs(vYaw) < 4) yaw += 4 * dt * Math.min(1, (idle - 2.5) / 2);
        }
      }
      draw(now);
      if (visible) raf = requestAnimationFrame(step);
    };
    const kick = () => {
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(step);
      }
    };

    // Direct manipulation: the surface under the finger stays under the finger.
    let startX = 0;
    let startY = 0;
    let startYaw = 0;
    let startPitch = 0;
    const degPerPx = () => 1 / (R * RAD);
    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      cv.setPointerCapture(e.pointerId);
      dragging = true;
      target = null; // interrupt any spin-to-spot mid-flight, from where it is now
      vYaw = vPitch = 0;
      idle = 0;
      startX = e.clientX;
      startY = e.clientY;
      startYaw = yaw;
      startPitch = pitch;
      hist.length = 0;
      hist.push({ x: e.clientX, y: e.clientY, t: e.timeStamp });
      box.classList.add('grab');
      kick();
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const k = degPerPx();
      yaw = startYaw + (e.clientX - startX) * k;
      const raw = startPitch + (e.clientY - startY) * k;
      pitch =
        raw > PITCH_MAX ? PITCH_MAX + rubber(raw - PITCH_MAX, 90) : raw < PITCH_MIN ? PITCH_MIN + rubber(raw - PITCH_MIN, 90) : raw;
      hist.push({ x: e.clientX, y: e.clientY, t: e.timeStamp });
      while (hist.length > 6) hist.shift();
    };
    const onUp = () => {
      if (!dragging) return;
      dragging = false;
      box.classList.remove('grab');
      const a = hist[0];
      const b = hist[hist.length - 1];
      const dtms = b && a ? b.t - a.t : 0;
      if (dtms > 0 && dtms < 160) {
        const k = degPerPx();
        vYaw = ((b.x - a.x) / dtms) * 1000 * k;
        vPitch = ((b.y - a.y) / dtms) * 1000 * k;
        // Choose the hotspot nearest where the flick will come to rest, then spring there with the same velocity.
        const restYaw = yaw + project(vYaw);
        let best = sel;
        let bestD = Infinity;
        spots.forEach((s, i) => {
          const d = Math.abs(((((-s.lon - restYaw) % 360) + 540) % 360) - 180);
          if (d < bestD) {
            bestD = d;
            best = i;
          }
        });
        if (bestD < 25 && Math.abs(vYaw) > 40) {
          const s = spots[best];
          const delta = ((((-s.lon - yaw) % 360) + 540) % 360) - 180;
          target = { yaw: yaw + delta, pitch: clamp(-s.lat * 0.6, PITCH_MIN, PITCH_MAX) };
          sel = best;
          setActive(best);
        }
      }
    };

    focus.current = (i: number) => {
      const s = spots[i];
      const delta = ((((-s.lon - yaw) % 360) + 540) % 360) - 180;
      target = { yaw: yaw + delta, pitch: clamp(-s.lat * 0.6, PITCH_MIN, PITCH_MAX) };
      if (reduced) {
        yaw = target.yaw;
        pitch = target.pitch;
        target = null;
      }
      sel = i;
      idle = 0;
      kick();
    };

    cv.addEventListener('pointerdown', onDown);
    cv.addEventListener('pointermove', onMove);
    cv.addEventListener('pointerup', onUp);
    cv.addEventListener('pointercancel', onUp);
    const ro = new ResizeObserver(() => {
      size();
      kick();
    });
    ro.observe(box);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) kick();
    });
    io.observe(box);
    size();
    draw(performance.now());

    return () => {
      cv.removeEventListener('pointerdown', onDown);
      cv.removeEventListener('pointermove', onMove);
      cv.removeEventListener('pointerup', onUp);
      cv.removeEventListener('pointercancel', onUp);
      ro.disconnect();
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  const choose = (i: number) => {
    setActive(i);
    focus.current?.(i);
  };

  return (
    <section className="globe" aria-labelledby="globe-h">
      <div className="globe-copy">
        <p className="eyebrow" data-reveal="fade">
          Across the continent
        </p>
        <h2 id="globe-h" className="h2" data-reveal="lines">
          <span className="ln">
            <span>One continent.</span>
          </span>
          <span className="ln">
            <span className="dim">Every resource.</span>
          </span>
        </h2>
        <p className="lead" data-reveal="fade">
          Drag the globe, or pick a place, to see where Africa’s sun, wind, heat and waste can become power.
        </p>
        <ul className="globe-list" data-reveal="fade">
          {spots.map((s, i) => (
            <li key={s.place}>
              <button className={`press${i === active ? ' on' : ''}`} aria-pressed={i === active} onClick={() => choose(i)}>
                <span className="gl-name">{s.name}</span>
                <span className="gl-place">{s.place}</span>
              </button>
            </li>
          ))}
        </ul>
        <p className="globe-note" aria-live="polite">
          {spots[active].note}
        </p>
      </div>
      <div className="globe-stage" ref={wrap}>
        <canvas ref={canvas} role="img" aria-label={`Globe centred on ${spots[active].place}`} />
      </div>
    </section>
  );
}
