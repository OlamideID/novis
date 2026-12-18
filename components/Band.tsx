'use client';

import { useEffect, useRef } from 'react';
import Photo from './Photo';
import type { PhotoKey } from '@/lib/content';
import { clamp } from '@/lib/img';

type Props = {
  photo: PhotoKey;
  lines: [string, string];
  stat?: { value: string; label: string };
  id?: string;
};

/** Full-width photo band: the photo is held almost still while the band scrolls over it. */
export default function Band({ photo, lines, stat, id }: Props) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const img = el.querySelector<HTMLElement>('.band-img')!;
    const wash = el.querySelector<HTMLElement>('.band-wash')!;
    let raf = 0;
    let visible = false;
    const frame = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const H = window.innerHeight;
      img.style.transform = `translate3d(0, ${(r.top * 0.05).toFixed(1)}px, 0)`;
      wash.style.opacity = (0.55 * (1 - clamp((H - r.top) / (H * 0.75)))).toFixed(3);
      if (visible) raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(frame);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={root} className="band" id={id}>
      <div className="band-img">
        <Photo k={photo} />
      </div>
      <div className="band-shade" />
      <div className="band-wash" />
      <h2 className="band-h" data-reveal="lines">
        <span className="ln">
          <span>{lines[0]}</span>
        </span>
        <span className="ln">
          <span>{lines[1]}</span>
        </span>
      </h2>
      {stat && (
        <p className="band-stat" data-reveal="fade">
          <b>{stat.value}</b>
          <span>{stat.label}</span>
        </p>
      )}
    </section>
  );
}
