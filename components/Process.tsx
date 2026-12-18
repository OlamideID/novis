'use client';

import { useEffect, useRef } from 'react';
import Photo from './Photo';
import { photos, stages } from '@/lib/content';
import { photoSrcSet, photoUrl } from '@/lib/img';

/** Four stages on the left; a sticky photo card on the right wipes to the active stage. */
export default function Process() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const items = Array.from(el.querySelectorAll<HTMLElement>('.stage'));
    const card = el.querySelector<HTMLElement>('.pcard')!;
    const cap = el.querySelector<HTMLElement>('.pcap')!;
    let active = 0;
    let raf = 0;
    let visible = false;
    let destroyed = false;
    const timers: number[] = [];

    const show = (i: number) => {
      const s = stages[i];
      const lay = document.createElement('div');
      lay.className = 'lay wipe';
      const img = document.createElement('img');
      img.src = photoUrl(s.photo, 1440);
      img.srcset = photoSrcSet(s.photo, 2048);
      img.sizes = '(max-width: 820px) 88vw, 44vw';
      img.alt = photos[s.photo].alt;
      img.decoding = 'async';
      lay.appendChild(img);
      card.insertBefore(lay, cap);
      cap.innerHTML = `${s.caption[0]}<br>${s.caption[1]}`;
      requestAnimationFrame(() => requestAnimationFrame(() => lay.classList.add('go')));
      timers.push(
        window.setTimeout(() => {
          if (destroyed) return;
          const all = Array.from(card.querySelectorAll('.lay'));
          all.slice(0, all.indexOf(lay)).forEach((n) => n.remove());
        }, 420),
      );
    };

    const frame = () => {
      raf = 0;
      if (destroyed) return;
      const H = window.innerHeight;
      const small = window.innerWidth <= 820 || H > window.innerWidth;
      const ref = small ? 0.7 * H : H / 2;
      let best = 0;
      let bestD = Infinity;
      items.forEach((it, i) => {
        const r = it.getBoundingClientRect();
        const c = small ? r.top + 0.4 * H : r.top + r.height / 2;
        const d = Math.abs(c - ref);
        if (d < bestD) {
          bestD = d;
          best = i;
        }
      });
      if (best !== active) {
        active = best;
        items.forEach((it, i) => it.classList.toggle('active', i === best));
        show(best);
      }
      if (visible) raf = requestAnimationFrame(frame);
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(frame);
    });
    io.observe(el);
    items[0]?.classList.add('active');

    return () => {
      destroyed = true;
      io.disconnect();
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <section ref={root} className="process" id="process" aria-labelledby="process-h">
      <div className="process-intro">
        <h2 id="process-h" className="h2" data-reveal="lines">
          <span className="ln">
            <span>One team, from survey</span>
          </span>
          <span className="ln">
            <span className="dim">
              to <em>switch-on.</em>
            </span>
          </span>
        </h2>
        <p className="lead" data-reveal="fade">
          We assess, design, build and operate in-house, so every stage is handed to the next by the people who will keep
          your system running.
        </p>
      </div>
      <div className="proc">
        <div className="stages">
          {stages.map((s) => (
            <article className="stage" key={s.n}>
              <div className="stage-badge" data-reveal="fade">
                <b>{s.n}</b>
                <span className="eyebrow">Stage · {s.label}</span>
              </div>
              <h3 className="h3" data-reveal="lines">
                <span className="ln">
                  <span>{s.heading[0]}</span>
                </span>
                <span className="ln">
                  <span>{s.heading[1]}</span>
                </span>
              </h3>
              <p className="stage-p" data-reveal="fade">
                {s.text}
              </p>
              <ul className="stage-list" data-reveal="fade">
                {s.list.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="pcol">
          <div className="pcard">
            <div className="lay">
              <Photo k={stages[0].photo} sizes="(max-width: 820px) 88vw, 44vw" max={2048} />
            </div>
            <p className="pcap" aria-hidden="true">
              {stages[0].caption[0]}
              <br />
              {stages[0].caption[1]}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
