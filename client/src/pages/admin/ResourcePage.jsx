import { useCallback, useEffect, useState } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Download, Search, Trash2 } from 'lucide-react';
import { deleteResource, exportResourceUrl, listResource, updateResource } from '../../services/adminService.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { AButton, AField, Card, Drawer, Notice, PageTitle, Spinner, StatusPill, inputClass } from '../../components/admin/ui.jsx';
import { formatDate, titleCase } from '../../utils/format.js';
import { RESOURCES } from './resources.js';

export default function ResourcePage() {
  const { resource } = useParams();
  const config = RESOURCES[resource];
  const { isAdmin } = useAuth();
  const [query, setQuery] = useState({ page: 1, search: '', status: '' });
  const [searchInput, setSearchInput] = useState('');
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState(null);
  const [saving, setSaving] = useState(false);

  const load = useCallback(() => {
    if (!config) return;
    const params = { page: query.page, limit: 20 };
    if (query.search) params.search = query.search;
    if (query.status) params.status = query.status;
    if (query.enquiryType) params.enquiryType = query.enquiryType;
    listResource(resource, params).then(setData).catch((e) => setError(e.normalised?.message));
  }, [resource, query, config]);

  useEffect(() => {
    setData(null);
    load();
  }, [load]);

  useEffect(() => {
    setQuery({ page: 1, search: '', status: '' });
    setSearchInput('');
    setSelected(null);
  }, [resource]);

  if (!config) return <Navigate to="/admin" replace />;

  const save = async (changes) => {
    setSaving(true);
    try {
      const item = await updateResource(resource, selected.id, changes);
      setSelected(item);
      load();
    } catch (e) {
      setError(e.normalised?.message);
    } finally {
      setSaving(false);
    }
  };

  const remove = async () => {
    if (!window.confirm('Delete this record permanently?')) return;
    try {
      await deleteResource(resource, selected.id);
      setSelected(null);
      load();
    } catch (e) {
      setError(e.normalised?.message);
    }
  };

  const statusOf = (i) => (config.statusKey === 'notified' ? (i.notified ? 'notified' : 'waiting') : i.status);

  return (
    <>
      <PageTitle
        title={config.title}
        description={config.description}
        actions={isAdmin && (
          <a href={exportResourceUrl(resource)} className="inline-flex min-h-10 items-center gap-2 border border-espresso/20 px-4 text-sm hover:border-espresso">
            <Download className="h-4 w-4" aria-hidden="true" /> Export CSV
          </a>
        )}
      />

      <form
        className="mb-5 flex flex-col gap-3 sm:flex-row"
        onSubmit={(e) => {
          e.preventDefault();
          setQuery((q) => ({ ...q, page: 1, search: searchInput.trim() }));
        }}
      >
        <label className="relative flex-1">
          <span className="sr-only">Search</span>
          <Search aria-hidden="true" className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input className={`${inputClass} pl-9`} placeholder="Search…" value={searchInput} onChange={(e) => setSearchInput(e.target.value)} />
        </label>
        {config.statuses && (
          <select aria-label="Filter by status" className={`${inputClass} sm:w-44`} value={query.status} onChange={(e) => setQuery((q) => ({ ...q, page: 1, status: e.target.value }))}>
            <option value="">All statuses</option>
            {config.statuses.map((s) => <option key={s} value={s}>{titleCase(s)}</option>)}
          </select>
        )}
        {config.filters?.map((f) => (
          <select key={f.key} aria-label={`Filter by ${f.label}`} className={`${inputClass} sm:w-44`} value={query[f.key] || ''} onChange={(e) => setQuery((q) => ({ ...q, page: 1, [f.key]: e.target.value }))}>
            <option value="">All {f.label.toLowerCase()}s</option>
            {f.options.map((o) => <option key={o} value={o}>{titleCase(o)}</option>)}
          </select>
        ))}
        <AButton type="submit" variant="ghost">Search</AButton>
      </form>

      <Notice>{error}</Notice>

      <Card className="overflow-x-auto">
        {!data ? (
          <div className="p-8"><Spinner /></div>
        ) : data.items.length === 0 ? (
          <p className="p-8 text-sm text-muted-strong">No records found.</p>
        ) : (
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-espresso/10 text-xs uppercase tracking-wider text-muted-strong">
              <tr>
                <th className="px-5 py-3 font-semibold">Received</th>
                {config.columns.map((c) => <th key={c.label} className="px-5 py-3 font-semibold">{c.label}</th>)}
                <th className="px-5 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-espresso/8">
              {data.items.map((item) => (
                <tr key={item.id} className="cursor-pointer hover:bg-cream/60" onClick={() => setSelected(item)}>
                  <td className="whitespace-nowrap px-5 py-3 text-muted-strong">
                    <button type="button" className="text-left underline-offset-2 hover:underline" onClick={(e) => { e.stopPropagation(); setSelected(item); }}>
                      {formatDate(item.createdAt)}
                    </button>
                  </td>
                  {config.columns.map((c) => <td key={c.label} className="max-w-[260px] truncate px-5 py-3">{c.render(item)}</td>)}
                  <td className="px-5 py-3"><StatusPill value={statusOf(item)} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>

      {data && data.pagination.pages > 1 && (
        <div className="mt-4 flex items-center justify-between text-sm">
          <p className="text-muted-strong">Page {data.pagination.page} of {data.pagination.pages} · {data.pagination.total} records</p>
          <div className="flex gap-2">
            <AButton variant="ghost" disabled={query.page <= 1} onClick={() => setQuery((q) => ({ ...q, page: q.page - 1 }))} aria-label="Previous page"><ChevronLeft className="h-4 w-4" /></AButton>
            <AButton variant="ghost" disabled={query.page >= data.pagination.pages} onClick={() => setQuery((q) => ({ ...q, page: q.page + 1 }))} aria-label="Next page"><ChevronRight className="h-4 w-4" /></AButton>
          </div>
        </div>
      )}

      <Drawer
        open={Boolean(selected)}
        title={config.singular}
        onClose={() => setSelected(null)}
        footer={isAdmin && selected && (
          <AButton variant="danger" onClick={remove}><Trash2 className="h-4 w-4" aria-hidden="true" /> Delete</AButton>
        )}
      >
        {selected && (
          <div className="space-y-6">
            <dl className="space-y-4 text-sm">
              <div><dt className="text-xs font-semibold uppercase tracking-wider text-muted-strong">Received</dt><dd className="mt-1">{formatDate(selected.createdAt)}</dd></div>
              {config.detail.map(([label, key]) => (
                <div key={key}>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted-strong">{label}</dt>
                  <dd className="mt-1 whitespace-pre-wrap break-words">
                    {Array.isArray(selected[key]) ? selected[key].map(titleCase).join(', ') || '—' : key === 'email' ? <a className="text-coffee-brown underline" href={`mailto:${selected[key]}`}>{selected[key]}</a> : key === 'enquiryType' ? titleCase(selected[key]) : selected[key] || '—'}
                  </dd>
                </div>
              ))}
            </dl>
            {config.editable.status && (
              <AField label="Status">
                <select className={inputClass} value={selected.status} disabled={saving} onChange={(e) => save({ status: e.target.value })}>
                  {config.statuses.map((s) => <option key={s} value={s}>{titleCase(s)}</option>)}
                </select>
              </AField>
            )}
            {config.editable.notified && (
              <label className="flex items-center gap-3 text-sm">
                <input type="checkbox" checked={selected.notified} disabled={saving} onChange={(e) => save({ notified: e.target.checked })} />
                Marked as notified about the launch
              </label>
            )}
            {config.editable.notes && <NotesEditor key={selected.id} initial={selected.internalNotes} saving={saving} onSave={(internalNotes) => save({ internalNotes })} />}
          </div>
        )}
      </Drawer>
    </>
  );
}

function NotesEditor({ initial = '', onSave, saving }) {
  const [value, setValue] = useState(initial || '');
  return (
    <AField label="Internal notes" hint="Visible to the Cafe Milano team only.">
      <textarea rows={4} className={inputClass} value={value} onChange={(e) => setValue(e.target.value)} maxLength={2000} />
      <AButton className="mt-2" disabled={saving || value === (initial || '')} onClick={() => onSave(value)}>Save notes</AButton>
    </AField>
  );
}
