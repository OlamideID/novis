'use client';

import { useEffect, useRef } from 'react';
import Photo from './Photo';
import type { PhotoKey } from '@/lib/content';
import { clamp, prefersReducedMotion } from '@/lib/img';

type Props = { photo: PhotoKey; eyebrow: string; title: string; lede?: string };

/** Full-bleed page hero. As you scroll, the photo settles back and dims under the copy. */
export default function PageHero({ photo, eyebrow, title, lede }: Props) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    const img = el.querySelector<HTMLElement>('.ph-img')!;
    const dim = el.querySelector<HTMLElement>('.ph-dim')!;
    let raf = 0;
    let visible = true;
    const frame = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const p = clamp(-r.top / Math.max(1, r.height));
      img.style.transform = `translate3d(0, ${(p * r.height * 0.25).toFixed(1)}px, 0) scale(${(1.08 - 0.08 * p).toFixed(4)})`;
      dim.style.opacity = (p * 0.7).toFixed(3);
      if (visible) raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(frame);
    });
    io.observe(el);
    raf = requestAnimationFrame(frame);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={root} className="ph">
      <div className="ph-img">
        <Photo k={photo} priority />
      </div>
      <div className="ph-shade" />
      <div className="ph-dim" />
      <div className="ph-copy">
        <p className="eyebrow ph-in" style={{ animationDelay: '80ms' }}>
          {eyebrow}
        </p>
        <h1 className="ph-h1 ph-in" style={{ animationDelay: '160ms' }}>
          {title}
        </h1>
        {lede && (
          <p className="ph-lede ph-in" style={{ animationDelay: '260ms' }}>
            {lede}
          </p>
        )}
      </div>
    </section>
  );
}
