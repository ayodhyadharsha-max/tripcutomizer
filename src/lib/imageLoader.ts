/**
 * Custom Next.js Image loader that optimizes Unsplash URLs natively via imgix params
 * and appends a cache-busting release token on local static assets so updated photos
 * bypass stale CDN edge caches.
 */
export default function imageLoader({
  src,
  width,
  quality,
}: {
  src: string;
  width: number;
  quality?: number;
}) {
  if (src.startsWith('data:') || src.startsWith('blob:')) {
    return src;
  }
  if (src.startsWith('https://images.unsplash.com/')) {
    try {
      const url = new URL(src);
      url.searchParams.set('w', String(width));
      url.searchParams.set('q', String(quality || 75));
      if (!url.searchParams.has('auto')) url.searchParams.set('auto', 'format');
      if (!url.searchParams.has('fit')) url.searchParams.set('fit', 'crop');
      return url.toString();
    } catch {
      return src;
    }
  }
  const sep = src.includes('?') ? '&' : '?';
  return `${src}${sep}v=20261217&w=${width}`;
}
