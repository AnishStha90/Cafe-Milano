import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ChevronDown, Eye, HelpCircle, Menu as MenuIcon, PanelBottom, Phone, RotateCcw, Search } from 'lucide-react';
import { AButton, Notice, PageTitle, Spinner } from '../../components/admin/ui.jsx';
import ContentField, { LinkSuggestions } from '../../components/admin/ContentFields.jsx';
import ContentPreview from '../../components/admin/ContentPreview.jsx';
import { getContent, resetContent, saveContent } from '../../services/adminService.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { useContentStore } from '../../content/ContentContext.jsx';
import { defaultContent } from '../../content/defaults.js';
import { CONTENT_SCHEMA } from '../../content/schema.js';
import { getPath, imageProps, mergeContent, setPath } from '../../content/utils.js';
import { validateSection } from '../../content/validate.js';
import { formatDate, resolveMediaUrl } from '../../utils/format.js';
import cn from '../../utils/cn.js';

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

/* ---------- Unsaved drafts: kept for this browser tab, so leaving the page never loses work ---------- */

const draftKey = (key) => `cm_content_draft_${key}`;

function readDraft(key) {
  try {
    return JSON.parse(window.sessionStorage.getItem(draftKey(key)));
  } catch {
    return null;
  }
}

function writeDraft(key, value) {
  try {
    if (value) window.sessionStorage.setItem(draftKey(key), JSON.stringify(value));
    else window.sessionStorage.removeItem(draftKey(key));
  } catch {
    /* storage unavailable: editing still works, only the safety copy is missing */
  }
}

/* ---------- Overview ---------- */

const SHARED = [
  { key: 'general', icon: MenuIcon },
  { key: 'contact', icon: Phone },
  { key: 'footer', icon: PanelBottom },
];
const PAGES = ['home', 'about', 'ourCoffee', 'experience', 'galleryPage', 'contactPage', 'business', 'notFound'];
const bySection = (key) => CONTENT_SCHEMA.find((s) => s.key === key);

// Pages without a photo of their own borrow one from a related section.
const COVERS = {
  home: 'home.hero.image',
  about: 'about.hero.image',
  ourCoffee: 'ourCoffee.hero.image',
  experience: 'experience.hero.image',
  galleryPage: 'home.why.image',
  contactPage: 'home.finalCta.image',
  business: 'about.commitment.image',
  notFound: 'home.intro.imageSmall',
};

const textsOf = (field, value) => {
  if (!value) return [];
  if (field.type === 'link') return [value.label, value.to];
  if (field.type === 'image') return [value.alt];
  if (field.type === 'list') return value;
  if (field.type === 'repeater') return value.flatMap((item) => field.fields.flatMap((f) => textsOf(f, getPath(item, f.path))));
  return [String(value).replaceAll('*', '')];
};

function searchContent(query, content) {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return [];
  const results = [];
  for (const section of CONTENT_SCHEMA) {
    section.groups.forEach((group, g) => {
      for (const field of group.fields) {
        const match = textsOf(field, getPath(content[section.key], field.path)).find((t) => t && String(t).toLowerCase().includes(q));
        if (match || field.label.toLowerCase().includes(q)) {
          results.push({ id: `${section.key}.${field.path}`, to: `/admin/content/${section.key}?group=${g}`, where: `${section.title} › ${group.title}`, label: field.label, text: match });
        }
      }
    });
  }
  return results;
}

function Status({ meta, draft }) {
  if (draft) return <span className="text-milano-red-deep">Unsaved changes</span>;
  return meta ? <>Edited {formatDate(meta.updatedAt)}</> : <>Original text</>;
}

const loadError = (err) =>
  !err.normalised?.status || err.normalised.status >= 500
    ? 'The content server is not responding, so nothing can be loaded or saved right now. Check that the API and database are running, then try again.'
    : err.normalised.message;

function LoadFailed({ message, onRetry }) {
  return (
    <div className="max-w-2xl rounded-lg bg-white p-6">
      <Notice>{message}</Notice>
      <AButton className="mt-4 rounded-md" onClick={onRetry}>Try again</AButton>
    </div>
  );
}

const quietLink = 'inline-flex min-h-10 items-center gap-2 rounded-md px-3 text-sm text-muted-strong transition-colors hover:bg-espresso/5 hover:text-espresso';
const subheading = 'mb-4 font-sans text-base font-semibold tracking-normal text-espresso';

export function ContentIndex() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');

  const load = useCallback(() => {
    getContent()
      .then((d) => {
        setData(d);
        setError('');
      })
      .catch((err) => setError(loadError(err)));
  }, []);
  useEffect(load, [load]);

  const content = useMemo(() => mergeContent(defaultContent, data?.content || {}), [data]);
  const results = useMemo(() => searchContent(query, content), [query, content]);
  const searching = query.trim().length > 1;

  return (
    <>
      <PageTitle
        title="Website content"
        description="Choose what you want to change. You will see the page update as you type."
        actions={<Link to="/admin/help/editing-pages" className={quietLink}><HelpCircle className="h-4 w-4" aria-hidden="true" /> How it works</Link>}
      />

      {error && <LoadFailed message={error} onRetry={load} />}
      {!error && !data && <Spinner />}

      {!error && data && (
        <>
          <div className="relative mb-10 max-w-2xl">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search the website text"
              placeholder="Find any text on the website, e.g. “wholesale”"
              className="h-13 w-full rounded-lg border border-espresso/15 bg-white pl-12 pr-4 text-base focus:border-espresso focus:outline-none focus:ring-4 focus:ring-espresso/5"
            />
          </div>

          {searching ? (
            <section aria-live="polite">
              <h2 className={subheading}>{results.length ? `${results.length} ${results.length === 1 ? 'match' : 'matches'}` : `Nothing found for “${query.trim()}”`}</h2>
              {results.length > 0 && (
                <ul className="divide-y divide-espresso/10 overflow-hidden rounded-lg bg-white">
                  {results.slice(0, 40).map((r) => (
                    <li key={r.id}>
                      <Link to={r.to} className="block px-5 py-3.5 transition-colors hover:bg-cream/60">
                        <span className="block text-[0.8rem] text-muted-strong">{r.where}</span>
                        <span className="mt-0.5 block truncate text-espresso"><strong className="font-semibold">{r.label}</strong>{r.text && ` — ${r.text}`}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ) : (
            <>
              <section className="mb-12">
                <h2 className={subheading}>On every page</h2>
                <div className="grid overflow-hidden rounded-lg bg-white md:grid-cols-3 md:divide-x md:divide-espresso/10 max-md:divide-y max-md:divide-espresso/10">
                  {SHARED.map(({ key, icon: Icon }) => {
                    const s = bySection(key);
                    return (
                      <Link key={key} to={`/admin/content/${key}`} className="group flex gap-4 p-5 transition-colors hover:bg-cream/60">
                        <Icon className="mt-0.5 h-5 w-5 shrink-0 text-milano-red" strokeWidth={1.7} aria-hidden="true" />
                        <span className="min-w-0">
                          <span className="block font-semibold text-espresso group-hover:underline group-hover:underline-offset-4">{s.title}</span>
                          <span className="mt-1 block text-sm leading-relaxed text-muted-strong">{s.description || 'Description, column headings, links and copyright line.'}</span>
                          <span className="mt-2 block text-[0.8rem] text-muted-strong"><Status meta={data.meta?.[key]} draft={readDraft(key)} /></span>
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </section>

              <section>
                <h2 className={subheading}>Pages</h2>
                <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2 xl:grid-cols-4">
                  {PAGES.map((key) => {
                    const s = bySection(key);
                    const cover = imageProps(getPath(content, COVERS[key]));
                    return (
                      <Link key={key} to={`/admin/content/${key}`} className="group block">
                        <span className="block aspect-[16/10] overflow-hidden rounded-lg bg-sand/50">
                          {cover.src && <img src={resolveMediaUrl(cover.src)} srcSet={cover.srcSet} sizes="320px" alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:scale-105" />}
                        </span>
                        <span className="mt-3 block font-semibold text-espresso group-hover:underline group-hover:underline-offset-4">{s.title}</span>
                        <span className="mt-0.5 block text-[0.8rem] text-muted-strong"><Status meta={data.meta?.[key]} draft={readDraft(key)} /></span>
                      </Link>
                    );
                  })}
                </div>
              </section>
            </>
          )}
        </>
      )}
    </>
  );
}

/* ---------- Editor ---------- */

const WIDE = '(min-width: 1280px)';

function useWideScreen() {
  const [wide, setWide] = useState(() => window.matchMedia(WIDE).matches);
  useEffect(() => {
    const mq = window.matchMedia(WIDE);
    const onChange = () => setWide(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return wide;
}

export default function ContentEditor() {
  const { section: key } = useParams();
  const section = bySection(key);
  // The key remounts the editor per section, so no state leaks from one section to another.
  return section ? <SectionEditor key={key} section={section} /> : <Navigate to="/admin/content" replace />;
}

function SectionEditor({ section }) {
  const { key } = section;
  const { admin } = useAuth();
  const { refresh } = useContentStore();
  const [params] = useSearchParams();
  const wide = useWideScreen();
  const formRef = useRef(null);

  const [saved, setSaved] = useState(null); // what the website shows now, defaults included
  const [meta, setMeta] = useState(null);
  const [draft, setDraft] = useState(null);
  const [error, setError] = useState('');
  const [errors, setErrors] = useState({});
  const [notice, setNotice] = useState(null);
  const [busy, setBusy] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [openGroup, setOpenGroup] = useState(() => {
    const g = Number(params.get('group'));
    return section.groups[g] ? g : 0;
  });

  const load = useCallback(() => {
    getContent()
      .then((d) => {
        const current = mergeContent(defaultContent[key], d.content?.[key] || {});
        const stored = readDraft(key);
        const savedAt = d.meta?.[key]?.updatedAt || null;
        setError('');
        setSaved(current);
        setMeta(d.meta?.[key] || null);
        setDraft(stored?.data || current);
        if (stored) {
          setNotice(
            stored.savedAt === savedAt
              ? { type: 'success', text: 'Your unsaved changes from earlier are still here.' }
              : { type: 'error', text: 'Someone saved this section after you started editing. Saving now will replace their version.' }
          );
        }
      })
      .catch((err) => setError(loadError(err)));
  }, [key]);
  useEffect(load, [load]);

  const dirty = Boolean(draft) && !same(draft, saved);

  // Keep a safety copy while there are unsaved edits, and warn before the tab closes.
  useEffect(() => {
    if (!draft) return undefined;
    if (!dirty) {
      writeDraft(key, null);
      return undefined;
    }
    writeDraft(key, { data: draft, savedAt: readDraft(key)?.savedAt ?? meta?.updatedAt ?? null });
    const onBeforeUnload = (e) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', onBeforeUnload);
    return () => window.removeEventListener('beforeunload', onBeforeUnload);
  }, [key, draft, dirty, meta]);

  const update = (path, value) => {
    setDraft((d) => setPath(d, path, value));
    setNotice(null);
    setErrors((prev) => (Object.keys(prev).length ? Object.fromEntries(Object.entries(prev).filter(([p]) => p !== path && !p.startsWith(`${path}.`))) : prev));
  };

  const save = async () => {
    const check = validateSection(section, draft);
    setErrors(check.errors);
    const count = Object.keys(check.errors).length;
    if (count) {
      setOpenGroup(check.groups[0]);
      setNotice({ type: 'error', text: count === 1 ? 'One field needs fixing before you can save.' : `${count} fields need fixing before you can save.` });
      window.setTimeout(() => {
        const field = formRef.current?.querySelector('[data-invalid]');
        field?.scrollIntoView({ block: 'center' });
        (field?.querySelector('[aria-invalid]') || field?.querySelector('input, textarea, button'))?.focus({ preventScroll: true });
      }, 50);
      return;
    }
    setBusy(true);
    setNotice(null);
    try {
      const res = await saveContent(key, draft);
      const current = mergeContent(defaultContent[key], res.data);
      setSaved(current);
      setDraft(current);
      setMeta(res.meta);
      setNotice({ type: 'success', text: 'Saved. The website now shows your changes.' });
      refresh();
    } catch (err) {
      const { status, message } = err.normalised || {};
      setNotice({ type: 'error', text: `${!status || status >= 500 ? 'Not saved: the server is not responding.' : `Not saved: ${message}`} Your changes are still here.` });
    } finally {
      setBusy(false);
    }
  };

  const discard = () => {
    setDraft(saved);
    setErrors({});
    setNotice(null);
  };

  const reset = async () => {
    setBusy(true);
    try {
      await resetContent(key);
      setSaved(defaultContent[key]);
      setDraft(defaultContent[key]);
      setMeta(null);
      setErrors({});
      setNotice({ type: 'success', text: 'Reset. The website shows the original text and photos again.' });
      refresh();
    } catch (err) {
      setNotice({ type: 'error', text: err.normalised?.message || 'Could not reset' });
    } finally {
      setBusy(false);
      setConfirmReset(false);
    }
  };

  const preview = draft && (
    <ContentPreview section={section} group={section.groups[openGroup]} draft={draft} onClose={wide ? undefined : () => setShowPreview(false)} />
  );

  return (
    <>
      <Link to="/admin/content" className="mb-3 inline-flex min-h-9 items-center gap-2 text-sm text-muted-strong hover:text-espresso">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Website content
      </Link>
      <PageTitle
        title={section.title}
        description={section.description}
        actions={
          <>
            {!wide && draft && (
              <button type="button" onClick={() => setShowPreview(true)} className={quietLink}><Eye className="h-4 w-4" aria-hidden="true" /> Preview</button>
            )}
            <Link to={`/admin/help/${section.help}`} className={quietLink}><HelpCircle className="h-4 w-4" aria-hidden="true" /> Help</Link>
          </>
        }
      />

      {error && <LoadFailed message={error} onRetry={load} />}
      {!error && !draft && <Spinner />}

      {!error && draft && (
        <div className="grid gap-8 pb-28 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          <fieldset ref={formRef} disabled={busy} className="min-w-0">
            <LinkSuggestions />
            <div className="divide-y divide-espresso/10 rounded-lg bg-white">
              {section.groups.map((group, i) => {
                const open = openGroup === i;
                const changed = group.fields.some((f) => !same(getPath(draft, f.path), getPath(saved, f.path)));
                return (
                  <section key={group.title}>
                    <h2 className="font-sans tracking-normal">
                      <button
                        type="button"
                        aria-expanded={open}
                        aria-controls={`group-${i}`}
                        onClick={() => setOpenGroup(open ? -1 : i)}
                        className="flex min-h-15 w-full items-center gap-3 rounded-lg px-5 text-left text-base font-semibold text-espresso transition-colors hover:bg-cream/50 md:px-6"
                      >
                        <span className="flex-1">{group.title}</span>
                        {changed && <span className="text-[0.8rem] font-medium text-milano-red-deep">Changed</span>}
                        <ChevronDown className={cn('h-5 w-5 shrink-0 text-muted transition-transform duration-300', open && 'rotate-180')} aria-hidden="true" />
                      </button>
                    </h2>
                    {open && (
                      <div id={`group-${i}`} className="px-5 pb-7 pt-1 md:px-6">
                        {group.description && <p className="mb-5 text-sm leading-relaxed text-muted-strong">{group.description}</p>}
                        <div className="grid gap-6">
                          {group.fields.map((f) => (
                            <ContentField key={f.path} field={f} path={f.path} errors={errors} value={getPath(draft, f.path)} onChange={(v) => update(f.path, v)} />
                          ))}
                        </div>
                      </div>
                    )}
                  </section>
                );
              })}
            </div>
            {admin?.role === 'admin' && meta && (
              <div className="mt-5 text-sm text-muted-strong">
                {confirmReset ? (
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="mr-2">Replace everything in “{section.title}” with the original text and photos?</p>
                    <AButton variant="danger" className="rounded-md" onClick={reset}>Yes, reset</AButton>
                    <AButton variant="ghost" className="rounded-md" onClick={() => setConfirmReset(false)}>Cancel</AButton>
                  </div>
                ) : (
                  <button type="button" onClick={() => setConfirmReset(true)} className={quietLink}><RotateCcw className="h-4 w-4" aria-hidden="true" /> Reset to original</button>
                )}
              </div>
            )}
          </fieldset>

          {wide && <div className="sticky top-6 h-[calc(100vh-8rem)]">{preview}</div>}
          {!wide && showPreview && <div className="fixed inset-0 z-50 bg-[#f4efe6] p-4">{preview}</div>}

          <div className="fixed inset-x-0 bottom-0 z-30 border-t border-espresso/10 bg-white px-5 py-3 lg:left-64 lg:px-10">
            <div className="mx-auto flex max-w-[1680px] flex-wrap items-center justify-between gap-3">
              <div className="min-w-0 flex-1 basis-60 text-sm">
                {notice ? (
                  <Notice type={notice.type}>{notice.text}</Notice>
                ) : dirty ? (
                  <span className="font-medium text-espresso">You have unsaved changes</span>
                ) : (
                  <span className="text-muted-strong">{meta ? `Last saved ${formatDate(meta.updatedAt)}${meta.updatedBy ? ` by ${meta.updatedBy}` : ''}` : 'Showing the original text'}</span>
                )}
              </div>
              <div className="flex gap-2">
                {dirty && <AButton variant="ghost" className="rounded-md" onClick={discard} disabled={busy}>Discard</AButton>}
                <AButton variant="red" className="rounded-md px-6" onClick={save} disabled={busy || !dirty}>{busy ? 'Saving…' : 'Save changes'}</AButton>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
