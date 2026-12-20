import { useState } from 'react';
import { ImageOff } from 'lucide-react';
import cn from '../../utils/cn.js';
import { resolveMediaUrl } from '../../utils/format.js';

/**
 * Image with responsive srcset, lazy loading and a graceful branded fallback.
 * If an image fails to load, a clearly-labelled placeholder replaces it (never a broken icon).
 */
export default function Img({ src, srcSet, sizes = "100vw", alt = "", className, priority = false, label, conceptual: _conceptual, ...rest }) {
  const [failed, setFailed] = useState(!src);

  if (failed) {
    return (
      <span
        role="img"
        aria-label={alt || 'Image placeholder'}
        className={cn(
          'flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-roast to-espresso p-6 text-center text-sand/80',
          className
        )}
      >
        <ImageOff className="h-6 w-6 opacity-70" aria-hidden="true" />
        <span className="eyebrow text-[0.6rem] text-sand/70">{label || 'Image to be replaced'}</span>
      </span>
    );
  }

  return (
    <img
      src={resolveMediaUrl(src)}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
      {...rest}
    />
  );
}
