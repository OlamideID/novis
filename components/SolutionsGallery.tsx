'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import Photo from './Photo';
import { sectors } from '@/lib/content';
import { clamp, prefersReducedMotion } from '@/lib/img';

const GLYPHS = '!<>-_\\/[]{}=+*^?#ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Pinned horizontal track: cards turn like pages as they pass, titles resolve with a short scramble. */
export default function SolutionsGallery() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = prefersReducedMotion();
    const slides = Array.from(el.querySelectorAll<HTMLElement>('.sg-slide'));
    const cards = slides.map((s) => s.querySelector<HTMLElement>('.sg-card')!);
    const texts = slides.map((s) => s.querySelector<HTMLElement>('.sg-txt')!);
    const titles = slides.map((s) => s.querySelector<HTMLElement>('.sg-title')!);
    const fill = el.querySelector<HTMLElement>('.sg-prog i')!;
    const count = el.querySelector<HTMLElement>('.sg-count b')!;
    const prev = el.querySelector<HTMLButtonElement>('.sg-prev')!;
    const next = el.querySelector<HTMLButtonElement>('.sg-next')!;
    const n = slides.length;

    let W = window.innerWidth;
    let H = window.innerHeight;
    let small = W <= 820 || H > W;
    let pitch = small ? W : W * 0.8;
    let travel = pitch * (n - 1);
    let raf = 0;
    let visible = false;
    let active = -1;
    let scrambleRaf = 0;
    let destroyed = false;

    const layout = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      small = W <= 820 || H > W;
      pitch = small ? W : W * 0.8;
      travel = pitch * (n - 1);
      el.style.height = `${Math.round(H + travel * (small ? 1.1 : 1))}px`;
    };

    const scramble = (i: number) => {
      cancelAnimationFrame(scrambleRaf);
      const t = titles[i];
      const lines = (t.dataset.text ?? '').split('\n');
      const total = lines.join('').length;
      const t0 = performance.now();
      const step = (now: number) => {
        if (destroyed) return;
        const k = clamp((now - t0) / 340);
        let n2 = 0;
        const html = lines
          .map((line) =>
            Array.from(line)
              .map((ch) => {
                const done = n2++ / total < k * 1.15 - 0.1;
                if (done || ch === ' ') return esc(ch);
                const g = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
                return `<span class="gl">${esc(g)}</span>`;
              })
              .join(''),
          )
          .join('<br>');
        t.innerHTML = html;
        t.style.textShadow = k < 1 ? `${((1 - k) * 3).toFixed(2)}px 0 rgba(243,241,234,.35)` : '';
        if (k < 1) scrambleRaf = requestAnimationFrame(step);
      };
      scrambleRaf = requestAnimationFrame(step);
    };

    const progress = () => {
      const r = el.getBoundingClientRect();
      return { r, p: clamp(-r.top / Math.max(1, r.height - H)) };
    };

    const frame = () => {
      raf = 0;
      if (destroyed) return;
      const { r, p } = progress();
      const x = -p * travel;
      const rest = small ? W / 2 : W * 0.63;
      slides.forEach((s, i) => {
        const sx = i * pitch + x;
        s.style.transform = `translate3d(${sx.toFixed(1)}px,0,0)`;
        const card = cards[i];
        const cr = card.offsetLeft + card.offsetWidth / 2 + sx;
        const d = (cr - rest) / W;
        const rot = reduced ? 0 : clamp(d < 0 ? d * 120 : d * 70, -62, 32);
        card.style.transformOrigin = d < 0 ? '100% 50%' : '0% 50%';
        card.style.transform = `perspective(${Math.round(W * 0.9)}px) rotateY(${rot.toFixed(2)}deg)`;
        texts[i].style.opacity = clamp(1 - Math.abs(sx / pitch) * 1.1, 0.12, 1).toFixed(3);
      });
      fill.style.transform = `scaleX(${p.toFixed(4)})`;
      const straddles = r.top < H / 2 && r.bottom > H / 2;
      const a = Math.round(p * (n - 1));
      if (straddles && a !== active) {
        active = a;
        count.textContent = String(a + 1).padStart(2, '0');
        if (!reduced) scramble(a);
      }
      if (visible) raf = requestAnimationFrame(frame);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };

    const go = (dir: number) => {
      const i = clamp((active < 0 ? 0 : active) + dir, 0, n - 1);
      const top = window.scrollY + el.getBoundingClientRect().top;
      const span = el.offsetHeight - H;
      window.scrollTo({ top: top + (span * i) / (n - 1) + 1, behavior: reduced ? 'auto' : 'smooth' });
    };
    const onPrev = () => go(-1);
    const onNext = () => go(1);
    prev.addEventListener('click', onPrev);
    next.addEventListener('click', onNext);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) kick();
    });
    io.observe(el);
    const onResize = () => {
      layout();
      kick();
    };
    window.addEventListener('resize', onResize);
    layout();
    kick();

    return () => {
      destroyed = true;
      io.disconnect();
      window.removeEventListener('resize', onResize);
      prev.removeEventListener('click', onPrev);
      next.removeEventListener('click', onNext);
      cancelAnimationFrame(raf);
      cancelAnimationFrame(scrambleRaf);
    };
  }, []);

  return (
    <section ref={root} className="sg" id="solutions" aria-label="Our solutions">
      <div className="sg-stick">
        <div className="sg-head">
          <p className="eyebrow">Solutions</p>
          <p className="sg-count" aria-hidden="true">
            <b>01</b> / {String(sectors.length).padStart(2, '0')}
          </p>
        </div>
        <div className="sg-track">
          {sectors.map((s, i) => {
            const [a, ...rest] = s.name.split(' ');
            const title = rest.length ? `${a}\n${rest.join(' ')}` : `${a}\n `;
            return (
              <article className="sg-slide" key={s.slug}>
                <div className="sg-txt">
                  <p className="eyebrow">
                    Solution {String(i + 1).padStart(2, '0')} / {String(sectors.length).padStart(2, '0')}
                  </p>
                  <h3 className="sg-title" data-text={title}>
                    {title.split('\n').map((l, j) => (
                      <span key={j}>
                        {j > 0 && <br />}
                        {l}
                      </span>
                    ))}
                  </h3>
                  <hr />
                  <p className="sg-p">{s.short}</p>
                  <Link className="sg-more" href={`/${s.slug}`}>
                    Explore {s.name.toLowerCase()}
                    <span aria-hidden="true"> →</span>
                  </Link>
                </div>
                <Link className="sg-card" href={`/${s.slug}`} tabIndex={-1} aria-hidden="true">
                  <Photo k={s.hero} sizes="(max-width: 820px) 86vw, 44vw" max={2048} />
                </Link>
              </article>
            );
          })}
        </div>
        <button className="sg-arrow sg-prev press" aria-label="Previous solution">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M12.5 4 6.5 10l6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <button className="sg-arrow sg-next press" aria-label="Next solution">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M7.5 4l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <div className="sg-prog" aria-hidden="true">
          <i />
        </div>
      </div>
    </section>
  );
}
