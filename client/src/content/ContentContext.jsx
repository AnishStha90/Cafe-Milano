import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getSiteContent } from '../services/contentService.js';
import { defaultContent } from './defaults.js';
import { mergeContent } from './utils.js';
import { PREVIEW_DRAFT, PREVIEW_READY, isPreview } from './preview.js';

const ContentContext = createContext({ content: defaultContent, refresh: () => {} });
const CACHE_KEY = 'cm_site_content_v1';
// How long a first-time visitor waits for saved content before the defaults are shown.
const FIRST_LOAD_TIMEOUT_MS = 2500;

function readCache() {
  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function writeCache(saved) {
  try {
    window.localStorage.setItem(CACHE_KEY, JSON.stringify(saved));
  } catch {
    /* storage full or disabled: the site still works without the cache */
  }
}

/**
 * Loads the content saved in Admin → Website content and merges it over the defaults.
 * Returning visitors render instantly from a local cache that is refreshed in the background;
 * first-time visitors wait briefly so they never see the default text flash and change.
 */
export function ContentProvider({ children }) {
  const [saved, setSaved] = useState(readCache);
  const [ready, setReady] = useState(() => saved !== null);
  const [draft, setDraft] = useState(null);

  const refresh = useCallback(
    () =>
      getSiteContent()
        .then((data) => {
          setSaved(data);
          writeCache(data);
        })
        .catch(() => {})
        .finally(() => setReady(true)),
    []
  );

  useEffect(() => {
    refresh();
    const timer = window.setTimeout(() => setReady(true), FIRST_LOAD_TIMEOUT_MS);
    return () => window.clearTimeout(timer);
  }, [refresh]);

  // Inside the admin's live preview, show the unsaved draft on top of the saved content.
  useEffect(() => {
    if (!isPreview) return undefined;
    const onMessage = (e) => {
      if (e.origin !== window.location.origin || e.source !== window.parent || e.data?.type !== PREVIEW_DRAFT) return;
      setDraft({ [e.data.key]: e.data.data });
    };
    window.addEventListener('message', onMessage);
    window.parent.postMessage({ type: PREVIEW_READY }, window.location.origin);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  const value = useMemo(
    () => ({ content: mergeContent(defaultContent, { ...saved, ...draft }), saved: saved || {}, refresh }),
    [saved, draft, refresh]
  );

  if (!ready) return <div className="min-h-screen bg-espresso" aria-busy="true" />;
  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}

/** The full merged site content (defaults + what the admin saved). */
export function useContent() {
  return useContext(ContentContext).content;
}

export function useContentStore() {
  return useContext(ContentContext);
}
