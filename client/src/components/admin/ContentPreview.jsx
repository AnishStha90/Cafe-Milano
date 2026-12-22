import { useCallback, useEffect, useRef, useState } from 'react';
import { ExternalLink, Monitor, Smartphone, X } from 'lucide-react';
import { PREVIEW_DRAFT, PREVIEW_READY, previewUrl } from '../../content/preview.js';
import { getPath, plainTitle } from '../../content/utils.js';
import cn from '../../utils/cn.js';

const DEVICES = {
  desktop: { label: 'Computer', icon: Monitor, width: 1280, height: 1080 },
  phone: { label: 'Phone', icon: Smartphone, width: 390, height: 780 },
};

const squash = (s) => String(s || '').replace(/\s+/g, ' ').trim();

/** Texts that identify a group on the page, most distinctive first. */
function landmarks(group, data) {
  const out = [];
  for (const f of group.fields) {
    const v = getPath(data, f.path);
    if (!v || f.path.startsWith('seo')) continue;
    if (f.type === 'title') out.unshift(plainTitle(v));
    else if (f.type === 'link') out.push(v.label);
    else if (f.type === 'list') out.push(v[0]);
    else if (f.type === 'repeater') out.push(v[0]?.title || v[0]?.label);
    else if (typeof v === 'string') out.push(v);
  }
  return out.map(squash).filter(Boolean);
}

/** The real page in a scaled frame, showing the unsaved draft and following the open group. */
export default function ContentPreview({ section, group, draft, onClose }) {
  const frameRef = useRef(null);
  const boxRef = useRef(null);
  const latest = useRef({ draft, group });
  const [device, setDevice] = useState(onClose ? 'phone' : 'desktop');
  const [ready, setReady] = useState(0);
  const [box, setBox] = useState({ width: 0, height: 0 });

  useEffect(() => { latest.current = { draft, group }; });

  const send = useCallback(() => {
    frameRef.current?.contentWindow?.postMessage({ type: PREVIEW_DRAFT, key: section.key, data: latest.current.draft }, window.location.origin);
  }, [section.key]);

  useEffect(() => {
    const onMessage = (e) => {
      if (e.origin !== window.location.origin || e.source !== frameRef.current?.contentWindow || e.data?.type !== PREVIEW_READY) return;
      send();
      setReady((n) => n + 1);
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [send]);

  // Send edits shortly after typing pauses, so long pages stay responsive.
  useEffect(() => {
    const t = window.setTimeout(send, 150);
    return () => window.clearTimeout(t);
  }, [draft, send]);

  // Scroll the page to the group being edited. Retries while the page is still loading.
  useEffect(() => {
    if (!ready || !group) return undefined;
    let tries = 0;
    let timer;
    const go = () => {
      const win = frameRef.current?.contentWindow;
      const nodes = win ? [...win.document.querySelectorAll('h1,h2,h3,p,span,a,button')] : [];
      for (const text of landmarks(group, latest.current.draft)) {
        const el = nodes.find((n) => (squash(n.getAttribute('aria-label')) === text || squash(n.textContent) === text) && n.getClientRects().length);
        if (el) {
          win.scrollTo({ top: Math.max(0, el.getBoundingClientRect().top + win.scrollY - 160), behavior: 'smooth' });
          return;
        }
      }
      if (tries++ < 12) timer = window.setTimeout(go, 200);
    };
    timer = window.setTimeout(go, 250);
    return () => window.clearTimeout(timer);
  }, [group, ready, device]);

  useEffect(() => {
    const ro = new ResizeObserver(([entry]) => setBox({ width: entry.contentRect.width, height: entry.contentRect.height }));
    ro.observe(boxRef.current);
    return () => ro.disconnect();
  }, []);

  const size = DEVICES[device];
  const scale = Math.min(1, box.width / size.width, box.height / size.height) || 0.1;

  return (
    <section aria-label="Live preview" className="flex h-full flex-col">
      <div className="flex items-center justify-between gap-3 pb-3">
        <h2 className="font-sans text-sm font-semibold tracking-normal text-espresso">Live preview</h2>
        <div className="flex items-center gap-1">
          {Object.entries(DEVICES).map(([key, d]) => (
            <button key={key} type="button" onClick={() => setDevice(key)} aria-pressed={device === key} className={cn('inline-flex min-h-9 items-center gap-2 rounded-md px-3 text-sm transition-colors', device === key ? 'bg-espresso text-cream' : 'text-muted-strong hover:bg-espresso/5')}>
              <d.icon className="h-4 w-4" aria-hidden="true" /> {d.label}
            </button>
          ))}
          <a href={section.page} target="_blank" rel="noreferrer" aria-label="Open the live page in a new tab" title="Open the live page" className="grid h-9 w-9 place-items-center rounded-md text-muted-strong hover:bg-espresso/5"><ExternalLink className="h-4 w-4" aria-hidden="true" /></a>
          {onClose && <button type="button" onClick={onClose} aria-label="Close preview" className="grid h-9 w-9 place-items-center rounded-md text-muted-strong hover:bg-espresso/5"><X className="h-5 w-5" aria-hidden="true" /></button>}
        </div>
      </div>
      <div ref={boxRef} className="relative min-h-0 flex-1">
        <div className="mx-auto overflow-hidden rounded-lg bg-espresso shadow-[0_18px_50px_-20px_rgb(38_24_17/0.5)]" style={{ width: size.width * scale, height: size.height * scale }}>
          <iframe ref={frameRef} title={`Preview of ${section.title}`} src={previewUrl(section.page)} className="origin-top-left border-0" style={{ width: size.width, height: size.height, transform: `scale(${scale})` }} />
        </div>
      </div>
    </section>
  );
}
