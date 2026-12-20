export const formatDate = (value) =>
  value ? new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(value)) : '—';

export const titleCase = (value = '') => value.replace(/[-_]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

// Resolve server-relative upload paths when the API is hosted on another origin.
export function resolveMediaUrl(url) {
  if (!url) return url;
  if (/^https?:\/\//.test(url)) return url;
  const apiBase = import.meta.env.VITE_API_URL || '/api';
  if (/^https?:\/\//.test(apiBase) && url.startsWith('/uploads/')) return new URL(url, apiBase).toString();
  return url;
}
