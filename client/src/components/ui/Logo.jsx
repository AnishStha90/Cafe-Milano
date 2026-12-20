import { Link } from 'react-router-dom';
import { site } from '../../config/site.js';
import cn from '../../utils/cn.js';

/**
 * The official Cafe Milano logo. Rendered as supplied — never recoloured, redrawn or stretched:
 * only the height is set and width follows the original aspect ratio.
 */
export default function Logo({ className, imgClassName, link = true, priority = false }) {
  const img = (
    <picture>
      <source srcSet={site.logo.src} type="image/webp" />
      <img
        src={site.logo.fallback}
        alt={site.logo.alt}
        width={site.logo.width}
        height={site.logo.height}
        className={cn('block h-auto w-full object-contain', imgClassName)}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
      />
    </picture>
  );
  if (!link) return <span className={cn('block', className)}>{img}</span>;
  return (
    <Link to="/" className={cn('block', className)} aria-label="Cafe Milano — home">
      {img}
    </Link>
  );
}
