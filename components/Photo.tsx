import { photos, type PhotoKey } from '@/lib/content';
import { photoSrcSet, photoUrl } from '@/lib/img';

type Props = {
  k: PhotoKey;
  sizes?: string;
  className?: string;
  priority?: boolean;
  max?: number;
};

/** A responsive Unsplash photo. Fills its box with object-fit: cover. */
export default function Photo({ k, sizes = '100vw', className, priority = false, max }: Props) {
  const p = photos[k];
  return (
    <img
      className={className}
      src={photoUrl(k, 1440)}
      srcSet={photoSrcSet(k, max)}
      sizes={sizes}
      alt={p.alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      style={'pos' in p && p.pos ? { objectPosition: p.pos } : undefined}
    />
  );
}
