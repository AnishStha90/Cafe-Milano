/**
 * Live preview: Admin → Website content shows the real site in an iframe (`?preview=1`) and sends
 * it the unsaved draft. Only same-origin messages from the parent admin page are accepted.
 */
export const PREVIEW_READY = 'cm-preview-ready';
export const PREVIEW_DRAFT = 'cm-preview-draft';

export const isPreview =
  typeof window !== 'undefined' && window.parent !== window && new URLSearchParams(window.location.search).has('preview');

/** Address of a page inside the preview frame: /contact#form → /contact?preview=1#form */
export function previewUrl(page) {
  const [path, hash] = page.split('#');
  return `${path}?preview=1${hash ? `#${hash}` : ''}`;
}
