import { photos, type PhotoKey } from '@/lib/content';
import { photoSrcSet, photoUrl } from '@/lib/img';

type Props = {
  k: PhotoKey;
  sizes?: string;
  className?: string;
  priority?: boolean;
  max?: number;
  /** Leave the image unloaded until a parent swaps data-src/data-srcset in. */
  hold?: boolean;
};

/** A responsive Unsplash photo. Fills its box with object-fit: cover. */
export default function Photo({ k, sizes = '100vw', className, priority = false, max, hold = false }: Props) {
  const p = photos[k];
  const src = photoUrl(k, 1440);
  const srcSet = photoSrcSet(k, max);
  return (
    <img
      className={className}
      src={hold ? undefined : src}
      srcSet={hold ? undefined : srcSet}
      data-src={hold ? src : undefined}
      data-srcset={hold ? srcSet : undefined}
      sizes={sizes}
      alt={p.alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      style={'pos' in p && p.pos ? { objectPosition: p.pos } : undefined}
    />
  );
}
