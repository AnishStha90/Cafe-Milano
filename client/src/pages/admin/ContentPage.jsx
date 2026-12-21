import { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowDown, ArrowUp, ChevronRight, ExternalLink, HelpCircle, Plus, RotateCcw, Save, Trash2 } from 'lucide-react';
import { AButton, Card, Notice, PageTitle, Spinner, inputClass } from '../../components/admin/ui.jsx';
import ImageInput from '../../components/admin/ImageInput.jsx';
import SplitWords from '../../animations/SplitWords.jsx';
import { getContent, resetContent, saveContent } from '../../services/adminService.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { useContentStore } from '../../content/ContentContext.jsx';
import { defaultContent } from '../../content/defaults.js';
import { CONTENT_SCHEMA } from '../../content/schema.js';
import { getPath, mergeContent, setPath } from '../../content/utils.js';
import { formatDate } from '../../utils/format.js';

/* ---------- Field widgets ---------- */

function FieldShell({ label, hint, children }) {
  return (
    <div className="block">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-strong">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-muted">{hint}</span>}
    </div>
  );
}

function MoveButtons({ index, count, onMove, onRemove, removable = true }) {
  return (
    <div className="flex shrink-0 gap-1">
      <button type="button" className="grid h-9 w-9 place-items-center border border-espresso/15 disabled:opacity-30" disabled={index === 0} onClick={() => onMove(index, -1)} aria-label="Move up">
        <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
      <button type="button" className="grid h-9 w-9 place-items-center border border-espresso/15 disabled:opacity-30" disabled={index === count - 1} onClick={() => onMove(index, 1)} aria-label="Move down">
        <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
      {removable && (
        <button type="button" className="grid h-9 w-9 place-items-center border border-milano-red/30 text-milano-red-deep hover:bg-milano-red hover:text-white" onClick={() => onRemove(index)} aria-label="Remove">
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

const move = (arr, i, dir) => {
  const next = [...arr];
  const j = i + dir;
  if (j < 0 || j >= next.length) return next;
  [next[i], next[j]] = [next[j], next[i]];
  return next;
};

function emptyItem(fields) {
  return fields.reduce((acc, f) => setPath(acc, f.path, f.type === 'select' ? f.options[0] : ''), {});
}

function Field({ field, value, onChange }) {
  const { type, label, hint } = field;

  if (type === 'textarea') {
    return (
      <FieldShell label={label} hint={hint}>
        <textarea rows={3} className={inputClass} value={value ?? ''} onChange={(e) => onChange(e.target.value)} />
      </FieldShell>
    );
  }

  if (type === 'title') {
    return (
      <FieldShell label={label} hint={hint}>
        <input className={inputClass} value={value ?? ''} onChange={(e) => onChange(e.target.value)} />
        {value && (
          <div className="mt-2 border border-dashed border-espresso/15 bg-cream px-3 py-2">
            <span className="mb-1 block text-[0.6rem] font-semibold uppercase tracking-wider text-muted">Preview</span>
            <SplitWords as="p" parts={value} className="font-display text-xl text-espresso" accentClassName="italic-accent text-milano-red" />
          </div>
        )}
      </FieldShell>
    );
  }

  if (type === 'select') {
    return (
      <FieldShell label={label} hint={hint}>
        <select className={inputClass} value={value ?? ''} onChange={(e) => onChange(e.target.value)}>
          {field.options.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      </FieldShell>
    );
  }

  if (type === 'link') {
    const v = value || {};
    return (
      <FieldShell label={label} hint={hint || 'Link: a page such as /contact, a section such as /contact#business-enquiry, or a full https:// address.'}>
        <div className="grid gap-2 sm:grid-cols-2">
          <input className={inputClass} placeholder="Button text" value={v.label ?? ''} onChange={(e) => onChange({ ...v, label: e.target.value })} aria-label={`${label} text`} />
          <input className={inputClass} placeholder="/page or https://…" value={v.to ?? ''} onChange={(e) => onChange({ ...v, to: e.target.value })} aria-label={`${label} link`} />
        </div>
      </FieldShell>
    );
  }

  if (type === 'image') {
    const v = value || {};
    return (
      <FieldShell label={label} hint={hint}>
        <ImageInput value={v.src} onChange={(src) => onChange({ ...v, src })} size={field.size} allowClear />
        <input
          className={`${inputClass} mt-2`}
          placeholder="Describe the photo (alt text for screen readers and Google)"
          value={v.alt ?? ''}
          onChange={(e) => onChange({ ...v, alt: e.target.value })}
          aria-label={`${label} description`}
        />
      </FieldShell>
    );
  }

  if (type === 'list') {
    const items = Array.isArray(value) ? value : [];
    return (
      <FieldShell label={label} hint={hint}>
        <div className="space-y-2">
          {items.map((item, i) => (
            <div key={i} className="flex gap-2">
              <textarea rows={item.length > 80 ? 3 : 1} className={inputClass} value={item} onChange={(e) => onChange(items.map((x, j) => (j === i ? e.target.value : x)))} aria-label={`${label} ${i + 1}`} />
              <MoveButtons index={i} count={items.length} onMove={(idx, dir) => onChange(move(items, idx, dir))} onRemove={(idx) => onChange(items.filter((_, j) => j !== idx))} />
            </div>
          ))}
          <AButton variant="ghost" onClick={() => onChange([...items, ''])}><Plus className="h-4 w-4" aria-hidden="true" /> Add</AButton>
        </div>
      </FieldShell>
    );
  }

  if (type === 'repeater') {
    const items = Array.isArray(value) ? value : [];
    return (
      <FieldShell label={label} hint={hint}>
        <div className="space-y-3">
          {items.map((item, i) => (
            <div key={i} className="border border-espresso/10 bg-[#fbf8f3] p-4">
              <div className="mb-3 flex items-center justify-between gap-3">
                <p className="text-sm font-semibold text-espresso">{field.itemLabel} {i + 1}</p>
                <MoveButtons
                  index={i}
                  count={items.length}
                  removable={!field.fixed}
                  onMove={(idx, dir) => onChange(move(items, idx, dir))}
                  onRemove={(idx) => onChange(items.filter((_, j) => j !== idx))}
                />
              </div>
              <div className="grid gap-4">
                {field.fields.map((sub) => (
                  <Field key={sub.path} field={sub} value={getPath(item, sub.path)} onChange={(v) => onChange(items.map((x, j) => (j === i ? setPath(x, sub.path, v) : x)))} />
                ))}
              </div>
            </div>
          ))}
          {!field.fixed && (
            <AButton variant="ghost" onClick={() => onChange([...items, emptyItem(field.fields)])}>
              <Plus className="h-4 w-4" aria-hidden="true" /> Add {field.itemLabel?.toLowerCase()}
            </AButton>
          )}
        </div>
      </FieldShell>
    );
  }

  const inputType = type === 'email' ? 'email' : type === 'url' ? 'url' : 'text';
  return (
    <FieldShell label={label} hint={hint}>
      <input type={inputType} className={inputClass} value={value ?? ''} onChange={(e) => onChange(e.target.value)} />
    </FieldShell>
  );
}

/* ---------- Validation before saving ---------- */

function validate(section, data) {
  const problems = [];
  const walk = (fields, obj, prefix) => {
    for (const f of fields) {
      const v = getPath(obj, f.path);
      const name = prefix ? `${prefix} → ${f.label}` : f.label;
      if (f.type === 'url' && v && !/^https:\/\//i.test(v)) problems.push(`${name}: must start with https://`);
      if (f.path === 'mapEmbedUrl' && v && !/^https:\/\/(www\.)?google\.[a-z.]+\/maps\/embed/i.test(v)) problems.push(`${name}: must be a Google Maps embed link (https://www.google.com/maps/embed…)`);
      if (f.type === 'email' && v && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) problems.push(`${name}: is not a valid email address`);
      if (f.type === 'link' && v?.to && !/^(\/|#|https?:\/\/|mailto:|tel:)/i.test(v.to)) problems.push(`${name}: link must start with / or https://`);
      if (f.type === 'repeater' && Array.isArray(v)) v.forEach((item, i) => walk(f.fields, item, `${name} ${i + 1}`));
      if (f.type === 'repeater' && !f.fixed && Array.isArray(v) && v.length === 0) problems.push(`${name}: needs at least one item`);
    }
  };
  section.groups.forEach((g) => walk(g.fields, data, g.title));
  return problems;
}

/* ---------- Pages ---------- */

export function ContentIndex() {
  const [meta, setMeta] = useState(null);
  useEffect(() => {
    getContent().then((d) => setMeta(d.meta)).catch(() => setMeta({}));
  }, []);

  return (
    <>
      <PageTitle
        title="Website content"
        description="Every text, button, link, contact detail and photo on the website. Pick a section to edit it. Products and gallery photos have their own pages."
        actions={<Link to="/admin/help/editing-pages" className="inline-flex min-h-10 items-center gap-2 border border-espresso/20 px-4 text-sm hover:border-espresso"><HelpCircle className="h-4 w-4" aria-hidden="true" /> How it works</Link>}
      />
      <div className="grid gap-3 md:grid-cols-2">
        {CONTENT_SCHEMA.map((s) => (
          <Link key={s.key} to={`/admin/content/${s.key}`} className="group flex items-center justify-between gap-4 border border-espresso/10 bg-white p-5 transition-colors hover:border-espresso/40">
            <span>
              <span className="block font-display text-lg text-espresso">{s.title}</span>
              {s.description && <span className="mt-1 block text-sm text-muted-strong">{s.description}</span>}
              <span className="mt-2 block text-xs text-muted">
                {meta === null ? '…' : meta[s.key] ? `Edited ${formatDate(meta[s.key].updatedAt)}${meta[s.key].updatedBy ? ` by ${meta[s.key].updatedBy}` : ''}` : 'Using the original text'}
              </span>
            </span>
            <ChevronRight className="h-5 w-5 shrink-0 text-muted transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        ))}
      </div>
    </>
  );
}

export default function ContentEditor() {
  const { section: key } = useParams();
  const section = useMemo(() => CONTENT_SCHEMA.find((s) => s.key === key), [key]);
  const { admin } = useAuth();
  const { refresh } = useContentStore();
  const [state, setState] = useState({ loading: true, error: '', meta: null, saved: null });
  const [draft, setDraft] = useState(null);
  const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState({ type: 'success', text: '' });

  useEffect(() => {
    if (!section) return;
    setState({ loading: true, error: '', meta: null, saved: null });
    setDirty(false);
    setNotice({ type: 'success', text: '' });
    getContent()
      .then((d) => {
        setState({ loading: false, error: '', meta: d.meta?.[key] || null, saved: d.content?.[key] || null });
        setDraft(mergeContent(defaultContent[key], d.content?.[key] || {}));
      })
      .catch((err) => setState({ loading: false, error: err.normalised?.message || 'Could not load content', meta: null, saved: null }));
  }, [key, section]);

  // Warn before closing the tab with unsaved edits.
  useEffect(() => {
    if (!dirty) return undefined;
    const onBeforeUnload = (e) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', onBeforeUnload);
    return () => window.removeEventListener('beforeunload', onBeforeUnload);
  }, [dirty]);

  if (!section) return <Navigate to="/admin/content" replace />;

  const update = (path, value) => {
    setDraft((d) => setPath(d, path, value));
    setDirty(true);
    setNotice({ type: 'success', text: '' });
  };

  const save = async () => {
    const problems = validate(section, draft);
    if (problems.length) {
      setNotice({ type: 'error', text: `Please fix: ${problems.join(' · ')}` });
      return;
    }
    setBusy(true);
    try {
      const res = await saveContent(key, draft);
      setState((s) => ({ ...s, meta: res.meta, saved: res.data }));
      setDirty(false);
      setNotice({ type: 'success', text: 'Saved. The website now shows your changes.' });
      refresh();
    } catch (err) {
      setNotice({ type: 'error', text: err.normalised?.message || 'Could not save' });
    } finally {
      setBusy(false);
    }
  };

  const reset = async () => {
    if (!window.confirm(`Put every field in “${section.title}” back to the original text and photos? Your edits to this section will be lost.`)) return;
    setBusy(true);
    try {
      await resetContent(key);
      setDraft(defaultContent[key]);
      setState((s) => ({ ...s, meta: null, saved: null }));
      setDirty(false);
      setNotice({ type: 'success', text: 'Reset to the original content.' });
      refresh();
    } catch (err) {
      setNotice({ type: 'error', text: err.normalised?.message || 'Could not reset' });
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <nav className="mb-3 text-xs text-muted-strong" aria-label="Breadcrumb">
        <Link to="/admin/content" className="hover:text-espresso">Website content</Link> <span aria-hidden="true">/</span> {section.title}
      </nav>
      <PageTitle
        title={section.title}
        description={section.description}
        actions={
          <>
            <Link to={`/admin/help/${section.help}`} className="inline-flex min-h-10 items-center gap-2 border border-espresso/20 px-4 text-sm hover:border-espresso">
              <HelpCircle className="h-4 w-4" aria-hidden="true" /> Help
            </Link>
            <a href={section.page} target="_blank" rel="noreferrer" className="inline-flex min-h-10 items-center gap-2 border border-espresso/20 px-4 text-sm hover:border-espresso">
              <ExternalLink className="h-4 w-4" aria-hidden="true" /> View page
            </a>
          </>
        }
      />

      {state.loading && <Spinner />}
      {state.error && <Notice>{state.error}</Notice>}

      {!state.loading && !state.error && draft && (
        <div className="pb-28">
          <p className="mb-6 text-xs text-muted">
            {state.meta ? `Last saved ${formatDate(state.meta.updatedAt)}${state.meta.updatedBy ? ` by ${state.meta.updatedBy}` : ''}.` : 'This section still shows the original text.'}
          </p>
          <div className="space-y-6">
            {section.groups.map((group) => (
              <Card key={group.title} className="p-6">
                <h2 className="font-display text-xl text-espresso">{group.title}</h2>
                {group.description && <p className="mt-1 text-sm text-muted-strong">{group.description}</p>}
                <div className="mt-5 grid gap-5">
                  {group.fields.map((f) => (
                    <Field key={f.path} field={f} value={getPath(draft, f.path)} onChange={(v) => update(f.path, v)} />
                  ))}
                </div>
              </Card>
            ))}
          </div>

          <div className="fixed inset-x-0 bottom-0 z-30 border-t border-espresso/10 bg-white/95 px-5 py-3 backdrop-blur lg:left-64">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 lg:px-5">
              <div className="min-w-0 flex-1 text-sm">
                {notice.text ? <Notice type={notice.type}>{notice.text}</Notice> : dirty ? <span className="text-milano-red-deep">You have unsaved changes.</span> : <span className="text-muted">No unsaved changes.</span>}
              </div>
              <div className="flex gap-2">
                {admin?.role === 'admin' && state.saved && (
                  <AButton variant="ghost" onClick={reset} disabled={busy}><RotateCcw className="h-4 w-4" aria-hidden="true" /> Reset to original</AButton>
                )}
                <AButton variant="red" onClick={save} disabled={busy || !dirty}><Save className="h-4 w-4" aria-hidden="true" /> {busy ? 'Saving…' : 'Save changes'}</AButton>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
