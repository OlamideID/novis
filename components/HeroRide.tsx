'use client';

import { useEffect, useRef } from 'react';
import Photo from './Photo';
import { company, photos, type PhotoKey } from '@/lib/content';
import { clamp, easeInOut, prefersReducedMotion } from '@/lib/img';

/** [time, opacity, scale, panX (fraction of width), panY (fraction of height)] */
type Key = [number, number, number, number, number];
type Tag = { text: string; u: number; v: number; from: number; to: number };
type Scene = { k: PhotoKey; label: string; caption: string; keys: Key[]; tags: Tag[] };

const T_END = 10;

// One day on clean power, sunrise to night, mapped onto a 10-second scroll timeline.
const scenes: Scene[] = [
  {
    k: 'jabi',
    label: 'Sunrise',
    caption: 'Sunrise over Jabi Lake, Abuja. Home of Novis Energy.',
    keys: [
      [0, 1, 1, 0, 0],
      [1.1, 1, 1.06, 0, 0],
      [1.6, 0, 1.16, 0, -0.03],
    ],
    tags: [],
  },
  {
    k: 'solarFarm',
    label: 'Utility solar',
    caption: 'Solar farms that power communities and industry.',
    keys: [
      [1.25, 0, 1.28, 0, 0.05],
      [1.6, 1, 1.14, 0, 0],
      [2.9, 1, 1.0, 0, 0],
      [3.25, 0, 1.0, 0, 0],
    ],
    tags: [{ text: 'Utility-scale arrays', u: 0.5, v: 0.62, from: 1.75, to: 2.95 }],
  },
  {
    k: 'rooftop',
    label: 'Rooftop solar',
    caption: 'Rooftop and hybrid systems for homes and businesses.',
    keys: [
      [2.9, 0, 1.18, 0, 0],
      [3.25, 1, 1.1, 0, 0],
      [4.35, 1, 1.0, 0, 0],
      [4.7, 0, 1.02, 0, 0],
    ],
    tags: [{ text: 'Rooftop PV', u: 0.55, v: 0.55, from: 3.35, to: 4.4 }],
  },
  {
    k: 'keke',
    label: 'Smart mobility',
    caption: 'Solar-powered electric tricycles, built for African streets.',
    keys: [
      [4.35, 0, 1.2, 0, 0],
      [4.7, 1, 1.12, 0, 0],
      [5.75, 1, 1.02, 0, 0],
      [6.1, 0, 1.0, 0, 0],
    ],
    tags: [{ text: 'Last-mile mobility', u: 0.38, v: 0.38, from: 4.85, to: 5.8 }],
  },
  {
    k: 'charger',
    label: 'EV charging',
    caption: 'Fast DC and solar-powered charging along city and highway corridors.',
    keys: [
      [5.75, 0, 1.22, 0, 0],
      [6.1, 1, 1.12, 0, 0],
      [7.1, 1, 1.02, 0, 0],
      [7.45, 0, 1.0, 0, 0],
    ],
    tags: [{ text: 'Fast DC charging', u: 0.42, v: 0.42, from: 6.25, to: 7.15 }],
  },
  {
    k: 'wind',
    label: 'Wind',
    caption: 'Mapping the continent’s strongest wind corridors.',
    keys: [
      [7.1, 0, 1.08, 0, 0],
      [7.45, 1, 1.04, 0, 0],
      [8.45, 1, 1.16, 0, -0.02],
      [8.85, 0, 1.22, 0, -0.03],
    ],
    tags: [{ text: 'Wind farms', u: 0.54, v: 0.5, from: 7.6, to: 8.5 }],
  },
  {
    k: 'lekki',
    label: 'All night',
    caption: 'Lekki-Ikoyi Link Bridge, Lagos, after dark.',
    keys: [
      [8.5, 0, 1.14, 0, 0],
      [8.9, 1, 1.06, 0, 0],
      [T_END, 1, 1.0, 0, 0],
    ],
    tags: [],
  },
];

function sample(keys: Key[], t: number): [number, number, number, number] {
  const first = keys[0];
  const last = keys[keys.length - 1];
  if (t <= first[0]) return [first[0] === 0 ? first[1] : 0, first[2], first[3], first[4]];
  if (t >= last[0]) return [last[0] === T_END ? last[1] : 0, last[2], last[3], last[4]];
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i];
    const b = keys[i + 1];
    if (t >= a[0] && t <= b[0]) {
      const e = easeInOut((t - a[0]) / (b[0] - a[0]));
      return [a[1] + (b[1] - a[1]) * e, a[2] + (b[2] - a[2]) * e, a[3] + (b[3] - a[3]) * e, a[4] + (b[4] - a[4]) * e];
    }
  }
  return [0, 1, 0, 0];
}

function objectPos(k: PhotoKey): [number, number] {
  const p = photos[k];
  const pos = 'pos' in p && p.pos ? p.pos : '50% 50%';
  const [x, y] = pos.split(' ').map((s) => parseFloat(s) / 100);
  return [Number.isFinite(x) ? x : 0.5, Number.isFinite(y) ? y : 0.5];
}

const clockAt = (t: number) => {
  const start = 6 * 60 + 12;
  const end = 21 * 60 + 40;
  const m = Math.round(start + (clamp(t / T_END) * (end - start)));
  return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
};

function Chars({ text, line }: { text: string; line: number }) {
  // Characters are grouped by word so a line can only wrap between words.
  let i = 0;
  const words = text.split(' ');
  return (
    <>
      {words.map((w, wi) => (
        <span className="wd" key={wi} aria-hidden="true">
          {Array.from(w + (wi < words.length - 1 ? ' ' : '')).map((c) => {
            const d = line * 30 + i++ * 8;
            return (
              <span key={d} className="ch" style={{ ['--d' as string]: `${d}ms` }}>
                {c}
              </span>
            );
          })}
        </span>
      ))}
    </>
  );
}

export default function HeroRide() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = prefersReducedMotion();
    const layers = Array.from(el.querySelectorAll<HTMLElement>('.ride-layer'));
    const tags = Array.from(el.querySelectorAll<HTMLElement>('.ride-tag'));
    const copyA = el.querySelector<HTMLElement>('.ride-copy')!;
    const hud = el.querySelector<HTMLElement>('.ride-hud')!;
    const clock = el.querySelector<HTMLElement>('.ride-clock b')!;
    const labelSlot = el.querySelector<HTMLElement>('.ride-label')!;
    const caption = el.querySelector<HTMLElement>('.ride-caption')!;
    const dashes = Array.from(el.querySelectorAll<HTMLElement>('.ride-dashes i'));
    const finale = el.querySelector<HTMLElement>('.ride-finale')!;
    const cells = el.querySelector<HTMLCanvasElement>('.ride-cells')!;
    const firstImg = layers[0]?.querySelector('img');
    const tagScene = tags.map((t) => Number(t.dataset.scene));
    const tagDef = tags.map((t) => {
      const s = scenes[Number(t.dataset.scene)];
      return s.tags[Number(t.dataset.tag)];
    });

    let W = window.innerWidth;
    let H = window.innerHeight;
    let cur = 0;
    let target = 0;
    let raf = 0;
    let visible = true;
    let active = -1;
    let lastClock = '';
    let introDone = reduced;
    let destroyed = false;

    const onResize = () => {
      W = window.innerWidth;
      H = window.innerHeight;
    };

    // --- Load reveal: staggered vertical bars uncover the first photo, top down.
    const small = W < 820 || H > W;
    const GC = small ? 5 : 10;
    const STAG = small ? 90 : 52;
    const BAR = 280;
    const DUR = (GC - 1) * STAG + BAR;
    const ctx = cells.getContext('2d');
    const drawCells = (ms: number) => {
      if (!ctx) return;
      cells.width = W;
      cells.height = H;
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = '#0c0f0d';
      for (let c = 0; c < GC; c++) {
        const x = clamp((ms - c * STAG) / BAR);
        const p = 0.5 - 0.5 * Math.cos(Math.PI * x);
        if (p >= 1) continue;
        const x0 = Math.round((c * W) / GC);
        const x1 = Math.round(((c + 1) * W) / GC);
        const y0 = Math.round(p * H);
        ctx.fillRect(x0, y0, x1 - x0, H - y0);
      }
    };
    const timers: number[] = [];
    if (reduced) {
      cells.style.display = 'none';
      copyA.classList.add('in');
    } else {
      drawCells(0);
      let started = false;
      const start = () => {
        if (started || destroyed) return;
        started = true;
        timers.push(
          window.setTimeout(() => {
            const t0 = performance.now();
            const tick = (now: number) => {
              if (destroyed) return;
              const ms = now - t0;
              drawCells(ms);
              if (ms < DUR) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
          }, 150),
          window.setTimeout(() => {
            introDone = true;
            copyA.classList.add('in');
          }, 150 + DUR - 250),
          window.setTimeout(() => (cells.style.display = 'none'), 150 + DUR + 100),
        );
      };
      if (firstImg?.complete && firstImg.naturalWidth > 0) start();
      else firstImg?.addEventListener('load', start, { once: true });
      timers.push(window.setTimeout(start, 2500));
    }

    // --- Rolling scene label.
    const roll = (text: string, down: boolean) => {
      const old = labelSlot.querySelector('span:not(.out)');
      const span = document.createElement('span');
      span.textContent = text;
      span.style.transform = `translateY(${down ? 100 : -100}%)`;
      span.style.opacity = '0';
      labelSlot.appendChild(span);
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          span.style.transform = 'none';
          span.style.opacity = '1';
        }),
      );
      if (old instanceof HTMLElement) {
        old.classList.add('out');
        old.style.transform = `translateY(${down ? -100 : 100}%)`;
        old.style.opacity = '0';
        window.setTimeout(() => old.remove(), 360);
      }
    };

    const render = (t: number) => {
      const ops: number[] = [];
      const xf: [number, number, number][] = [];
      layers.forEach((layer, i) => {
        let [op, sc, px, py] = sample(scenes[i].keys, t);
        const mx = Math.max(0, (sc - 1) / 2);
        const my = Math.max(0, (sc - 1) / 2);
        px = clamp(px, -mx, mx);
        py = clamp(py, -my, my);
        ops.push(op);
        xf.push([sc, px, py]);
        layer.style.opacity = op.toFixed(3);
        layer.style.visibility = op <= 0.001 ? 'hidden' : 'visible';
        layer.style.transform = `translate3d(${(px * W).toFixed(1)}px, ${(py * H).toFixed(1)}px, 0) scale(${sc.toFixed(4)})`;
      });

      // The scene that is most visible, preferring the later one in a cross-fade.
      let a = 0;
      ops.forEach((o, i) => {
        if (o >= ops[a] - 0.001) a = i;
      });
      if (a !== active) {
        const down = a > active;
        active = a;
        roll(scenes[a].label, down);
        caption.classList.remove('show');
        window.setTimeout(() => {
          caption.textContent = scenes[active].caption;
          caption.classList.add('show');
        }, 120);
        dashes.forEach((d, i) => d.classList.toggle('on', i === a));
      }

      // Copy A dissolves as the ride starts.
      const hk = clamp((t - 0.9) / 0.5);
      copyA.style.opacity = (1 - hk).toFixed(3);
      copyA.style.filter = hk > 0.001 ? `blur(${(hk * 8).toFixed(2)}px)` : '';
      copyA.style.transform = `translate3d(0, ${(-30 * hk).toFixed(1)}px, 0)`;
      copyA.style.pointerEvents = hk > 0.5 ? 'none' : '';
      copyA.style.visibility = hk >= 0.999 ? 'hidden' : 'visible';

      // HUD: clock, scene label, caption, dashes.
      const hudOn = introDone && t > 0.15 && t < 9.1;
      hud.classList.toggle('on', hudOn);
      const c = clockAt(t);
      if (c !== lastClock) {
        lastClock = c;
        clock.textContent = c;
      }

      // Tags sit on a point of their photo, mapped through the layer's live transform.
      tags.forEach((tag, j) => {
        const i = tagScene[j];
        const def = tagDef[j];
        const show = t >= def.from && t <= def.to && ops[i] > 0.5;
        tag.classList.toggle('show', show);
        if (!show && !tag.classList.contains('show')) return;
        const ar = photos[scenes[i].k].ar;
        const [ox, oy] = objectPos(scenes[i].k);
        const iw = W / H > ar ? W : H * ar;
        const ih = W / H > ar ? W / ar : H;
        const x0 = (W - iw) * ox + def.u * iw;
        const y0 = (H - ih) * oy + def.v * ih;
        const [sc, px, py] = xf[i];
        let x = W / 2 + (x0 - W / 2) * sc + px * W;
        const y = H / 2 + (y0 - H / 2) * sc + py * H;
        const half = tag.offsetWidth / 2;
        x = clamp(x, half + 12, W - half - 12);
        tag.style.left = `${x.toFixed(1)}px`;
        tag.style.top = `${y.toFixed(1)}px`;
      });

      finale.classList.toggle('on', t >= 9.15);
    };

    // Later scenes load only as the ride approaches them, not all at once on arrival.
    const sceneStart = scenes.map((s) => s.keys[0][0]);
    const loaded = layers.map((l) => !l.querySelector('img')?.dataset.src);
    const loadScene = (i: number) => {
      if (loaded[i]) return;
      loaded[i] = true;
      const img = layers[i].querySelector('img');
      if (!img?.dataset.src) return;
      img.srcset = img.dataset.srcset ?? '';
      img.src = img.dataset.src;
      delete img.dataset.src;
      delete img.dataset.srcset;
    };
    const loadAhead = (t: number) => {
      for (let i = 0; i < layers.length; i++) if (!loaded[i] && t >= sceneStart[i] - 2.4) loadScene(i);
    };

    const frame = () => {
      raf = 0;
      if (destroyed) return;
      const r = el.getBoundingClientRect();
      const span = Math.max(1, r.height - H);
      target = clamp(-r.top / span / 0.94) * T_END;
      loadAhead(Math.max(target, cur));
      if (reduced) cur = target;
      else {
        cur += (target - cur) * 0.085;
        if (Math.abs(target - cur) < 0.0005) cur = target;
      }
      render(cur);
      if (visible || cur !== target) raf = requestAnimationFrame(frame);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };

    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (visible) kick();
      },
      { rootMargin: '10% 0px' },
    );
    io.observe(el);
    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', kick, { passive: true });
    render(0);
    kick();

    return () => {
      destroyed = true;
      io.disconnect();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', kick);
      timers.forEach(clearTimeout);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={root} className="ride" aria-label="A day on clean power">
      <div className="ride-stage">
        {scenes.map((s, i) => (
          <div className="ride-layer" key={s.k} style={i === 0 ? undefined : { opacity: 0, visibility: 'hidden' }}>
            <Photo k={s.k} priority={i === 0} hold={i > 1} />
          </div>
        ))}
        <div className="ride-shade" />

        <div className="ride-copy">
          <p className="ride-eyebrow">
            <Chars text="Novis Energy · Abuja" line={0} />
            <span className="sr-only">Novis Energy, Abuja</span>
          </p>
          <h1 className="ride-h1">
            <span className="l1">
              <Chars text="Power that rises" line={1} />
            </span>
            <span className="l2">
              <Chars text="with the sun." line={2} />
            </span>
            <span className="sr-only">Power that rises with the sun.</span>
          </h1>
          <p className="ride-p fade">
            Solar, clean mobility, wind, geothermal and waste-to-energy systems, built for Africa from Abuja.
          </p>
          <div className="ride-cta fade">
            <a className="btn btn-light press" href="#solutions">
              Explore solutions
            </a>
            <a className="btn btn-ghost press" href={company.consultMail}>
              Book a consultation
            </a>
          </div>
          <p className="ride-hint fade" aria-hidden="true">
            Scroll to follow a day on clean power
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M6 2v8m0 0L2.5 6.5M6 10l3.5-3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          </p>
        </div>

        {scenes.flatMap((s, i) =>
          s.tags.map((tg, j) => (
            <div className="ride-tag" key={`${i}-${j}`} data-scene={i} data-tag={j} aria-hidden="true">
              <span>{tg.text}</span>
              <i />
              <b />
            </div>
          )),
        )}

        <div className="ride-hud" aria-hidden="true">
          <div className="ride-clock">
            <small>A day on clean power</small>
            <b>06:12</b>
          </div>
          <div className="ride-label" />
          <p className="ride-caption" />
          <div className="ride-dashes">
            {scenes.map((s) => (
              <i key={s.k} />
            ))}
          </div>
        </div>

        <div className="ride-finale">
          <p className="eyebrow fx">Day and night</p>
          <h2 className="ride-h2 fx">
            Lights on,
            <br />
            all night.
          </h2>
          <p className="fx">
            Clean, bankable energy systems for homes, businesses and communities across Africa, designed, built and
            maintained by one team.
          </p>
          <div className="ride-cta fx">
            <a className="btn btn-light press" href={company.consultMail}>
              Book a consultation
            </a>
            <a className="btn btn-ghost press" href="#solutions">
              See what we build
            </a>
          </div>
        </div>

        <canvas className="ride-cells" aria-hidden="true" />
      </div>
    </section>
  );
}
