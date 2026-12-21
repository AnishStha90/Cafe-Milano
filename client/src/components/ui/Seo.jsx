import { useLocation } from 'react-router-dom';
import { siteUrl } from '../../config/site.js';
import { useContent } from '../../content/ContentContext.jsx';

/**
 * Per-page SEO. React 19 hoists <title>, <meta> and <link> into <head> automatically.
 */
export default function Seo({ title, description, image, noindex = false, jsonLd }) {
  const { pathname } = useLocation();
  const { general } = useContent();
  const desc = description || general.seoDescription;
  const fullTitle = title ? `${title} | ${general.siteName}` : `${general.siteName} — ${general.tagline}`;
  const url = `${siteUrl}${pathname === '/' ? '/' : pathname}`;
  const img = image || general.shareImage?.src || '/og-image.jpg';
  const imageUrl = img.startsWith('http') ? img : `${siteUrl}${img}`;

  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={imageUrl} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />
      {noindex && <meta name="robots" content="noindex, nofollow" />}
      {jsonLd && <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>}
    </>
  );
}
