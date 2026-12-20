import { useLocation } from 'react-router-dom';
import { site } from '../../config/site.js';

/**
 * Per-page SEO. React 19 hoists <title>, <meta> and <link> into <head> automatically.
 */
export default function Seo({ title, description = site.description, image = '/og-image.jpg', noindex = false, jsonLd }) {
  const { pathname } = useLocation();
  const fullTitle = title ? `${title} | ${site.name}` : `${site.name} — ${site.tagline}`;
  const url = `${site.url}${pathname === '/' ? '/' : pathname}`;
  const imageUrl = image.startsWith('http') ? image : `${site.url}${image}`;

  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={imageUrl} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      {noindex && <meta name="robots" content="noindex, nofollow" />}
      {jsonLd && <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>}
    </>
  );
}
