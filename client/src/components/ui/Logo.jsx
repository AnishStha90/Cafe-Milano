import { Link } from 'react-router-dom';
import { officialLogo } from '../../config/site.js';
import { useContent } from '../../content/ContentContext.jsx';
import { resolveMediaUrl } from '../../utils/format.js';
import cn from '../../utils/cn.js';

/**
 * The Cafe Milano logo. Rendered as supplied — never recoloured, redrawn or stretched:
 * only the width is set and height follows the original aspect ratio.
 * A logo uploaded in Admin → Brand & menu replaces the official file.
 */
export default function Logo({ className, imgClassName, link = true, priority = false }) {
  const { general } = useContent();
  const custom = general.logo?.src;
  const alt = general.logo?.alt || general.siteName;
  const imgProps = {
    alt,
    className: cn('block h-auto w-full object-contain', imgClassName),
    decoding: 'async',
    fetchPriority: priority ? 'high' : 'auto',
  };
  const img = custom ? (
    <img src={resolveMediaUrl(custom)} {...imgProps} />
  ) : (
    <picture>
      <source srcSet={officialLogo.src} type="image/webp" />
      <img src={officialLogo.fallback} width={officialLogo.width} height={officialLogo.height} {...imgProps} />
    </picture>
  );
  if (!link) return <span className={cn('block', className)}>{img}</span>;
  return (
    <Link to="/" className={cn('block', className)} aria-label={`${general.siteName} — home`}>
      {img}
    </Link>
  );
}
