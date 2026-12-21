/** Helpers for reading and editing site content. */

const isPlainObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);

/**
 * Deep-merges saved content over the defaults. Objects merge key by key; arrays and values replace.
 * A saved value whose type doesn't match the default (e.g. text where a list is expected, from an
 * older or partial save) is ignored, so the site always gets usable content.
 */
export function mergeContent(defaults, saved) {
  if (saved === undefined || saved === null) return defaults;
  if (defaults === undefined) return saved;
  if (isPlainObject(defaults)) {
    if (!isPlainObject(saved)) return defaults;
    const out = { ...defaults };
    for (const [key, value] of Object.entries(saved)) {
      out[key] = mergeContent(defaults[key], value);
    }
    return out;
  }
  if (Array.isArray(defaults)) return Array.isArray(saved) ? saved : defaults;
  if (typeof defaults === 'string') return typeof saved === 'string' || typeof saved === 'number' ? String(saved) : defaults;
  return typeof saved === typeof defaults ? saved : defaults;
}

/**
 * Turns "Discover the World of *Exceptional* Coffee." into headline parts:
 * ['Discover the World of', { text: 'Exceptional', accent: true }, 'Coffee.'].
 * Arrays are passed through unchanged.
 */
export function parseTitle(value) {
  if (Array.isArray(value)) return value;
  if (!value) return [];
  const parts = [];
  String(value)
    .split('*')
    .forEach((chunk, i) => {
      const text = chunk.trim();
      if (!text) return;
      parts.push(i % 2 === 1 ? { text, accent: true } : text);
    });
  return parts;
}

/** Plain text of a headline, without accent markers. */
export const plainTitle = (value) => parseTitle(value).map((p) => (typeof p === 'string' ? p : p.text)).join(' ');

const UNSPLASH = /^https:\/\/images\.unsplash\.com\/(photo-[\w-]+)/;

/** Props for <Img> from an image value ({ src, alt }). Unsplash photos get a responsive srcset. */
export function imageProps(value) {
  if (!value?.src) return { src: '', alt: value?.alt || '' };
  const match = value.src.match(UNSPLASH);
  if (!match) return { src: value.src, alt: value.alt || '' };
  const url = (w) => `https://images.unsplash.com/${match[1]}?auto=format&fit=crop&w=${w}&q=80`;
  return {
    src: url(1600),
    srcSet: [640, 960, 1280, 1600, 2200].map((w) => `${url(w)} ${w}w`).join(', '),
    alt: value.alt || '',
  };
}

export function getPath(obj, path) {
  return path.split('.').reduce((acc, key) => (acc == null ? undefined : acc[key]), obj);
}

export function setPath(obj, path, value) {
  const keys = path.split('.');
  const out = Array.isArray(obj) ? [...obj] : { ...obj };
  let cur = out;
  keys.forEach((key, i) => {
    if (i === keys.length - 1) {
      cur[key] = value;
    } else {
      const next = cur[key];
      cur[key] = Array.isArray(next) ? [...next] : { ...(next || {}) };
      cur = cur[key];
    }
  });
  return out;
}

/** Only allow safe link targets: site paths, anchors, http(s), mailto and tel. */
export function safeHref(value) {
  if (!value) return '';
  const v = String(value).trim();
  if (/^(\/|#|https?:\/\/|mailto:|tel:)/i.test(v)) return v;
  return '';
}

export const isExternal = (to) => /^(https?:|mailto:|tel:)/i.test(to || '');

/** Google Maps embed links only, so the map frame can never load another site. */
export const safeMapUrl = (url) => (/^https:\/\/(www\.)?google\.[a-z.]+\/maps\/embed/i.test(url || '') ? url : '');

export const SOCIAL_NETWORKS = [
  { key: 'instagram', label: 'Instagram', icon: 'instagram' },
  { key: 'facebook', label: 'Facebook', icon: 'facebook' },
  { key: 'tiktok', label: 'TikTok', icon: 'tiktok' },
  { key: 'linkedin', label: 'LinkedIn', icon: 'linkedin' },
];

export const socialLinks = (contact) =>
  SOCIAL_NETWORKS.map((s) => ({ ...s, url: /^https:\/\//i.test(contact?.[s.key] || '') ? contact[s.key] : null }));
