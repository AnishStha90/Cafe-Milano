import { useEffect, useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { createProduct, deleteProduct, listProducts, updateProduct } from '../../services/adminService.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { AButton, AField, Card, Drawer, Notice, PageTitle, Spinner, StatusPill, inputClass } from '../../components/admin/ui.jsx';
import ImageInput from '../../components/admin/ImageInput.jsx';
import { IMAGE_SIZES } from '../../content/imageSizes.js';
import { BREW_METHODS, FLAVOURS, roastLabels } from '../../utils/coffee.js';

const empty = {
  name: '', slug: '', origin: '', coffeeType: '', roastLevel: 'to-be-confirmed', shortDescription: '', description: '',
  tastingNotes: '', flavour: {}, brewMethods: [], format: '', imageUrl: '', imageAlt: '', isPlaceholder: false, featured: false, published: true, order: 0,
};

const toForm = (p) => ({
  ...empty, ...p, tastingNotes: (p.tastingNotes || []).join(', '),
  flavour: p.flavour || {}, brewMethods: p.brewMethods || [], imageUrl: p.image?.url || '', imageAlt: p.image?.alt || '',
});

const toPayload = (f) => ({
  name: f.name, slug: f.slug || undefined, origin: f.origin, coffeeType: f.coffeeType, roastLevel: f.roastLevel,
  shortDescription: f.shortDescription, description: f.description, format: f.format,
  tastingNotes: f.tastingNotes.split(',').map((t) => t.trim()).filter(Boolean).slice(0, 8),
  flavour: Object.fromEntries(FLAVOURS.map(({ key }) => [key, Number(f.flavour[key]) || null])),
  brewMethods: f.brewMethods,
  image: { url: f.imageUrl || undefined, alt: f.imageAlt },
  isPlaceholder: f.isPlaceholder, featured: f.featured, published: f.published, order: Number(f.order) || 0,
});

export default function ProductsPage() {
  const { isAdmin } = useAuth();
  const [items, setItems] = useState(null);
  const [editing, setEditing] = useState(null);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [saving, setSaving] = useState(false);

  const load = () => listProducts().then(setItems).catch((e) => setMessage(e.normalised?.message));
  useEffect(() => { load(); }, []);

  const set = (k) => (e) => setEditing((f) => ({ ...f, [k]: e?.target ? (e.target.type === 'checkbox' ? e.target.checked : e.target.value) : e }));

  const setFlavour = (key) => (e) => setEditing((f) => ({ ...f, flavour: { ...f.flavour, [key]: e.target.value } }));
  const toggleBrew = (value) => () =>
    setEditing((f) => ({ ...f, brewMethods: f.brewMethods.includes(value) ? f.brewMethods.filter((b) => b !== value) : [...f.brewMethods, value] }));

  const save = async () => {
    setSaving(true);
    setErrors({});
    setMessage('');
    try {
      const payload = toPayload(editing);
      if (editing.id) await updateProduct(editing.id, payload);
      else await createProduct(payload);
      setEditing(null);
      load();
    } catch (e) {
      setErrors(e.normalised?.fieldErrors || {});
      setMessage(e.normalised?.message);
    } finally {
      setSaving(false);
    }
  };

  const remove = async (p) => {
    if (!window.confirm(`Delete “${p.name}”?`)) return;
    await deleteProduct(p.id).catch((e) => setMessage(e.normalised?.message));
    load();
  };

  return (
    <>
      <PageTitle
        title="Products"
        description="Manage the coffee collection shown on the website. Mark sample entries as placeholders until verified details are available."
        actions={<AButton variant="red" onClick={() => { setErrors({}); setEditing({ ...empty }); }}><Plus className="h-4 w-4" aria-hidden="true" /> Add product</AButton>}
      />
      {!editing && <Notice>{message}</Notice>}
      {!items ? <Spinner /> : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((p) => (
            <Card key={p.id} className="flex flex-col">
              <div className="aspect-[4/3] bg-sand/30">{p.image?.url && <img src={p.image.url} alt="" className="h-full w-full object-cover" loading="lazy" />}</div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex flex-wrap gap-2">
                  <StatusPill value={p.published ? 'published' : 'draft'} />
                  {p.featured && <StatusPill value="featured" />}
                  {p.isPlaceholder && <StatusPill value="placeholder" />}
                </div>
                <h2 className="mt-3 font-display text-xl">{p.name}</h2>
                <p className="mt-1 text-sm text-muted-strong">{p.origin} · {roastLabels[p.roastLevel]}</p>
                <div className="mt-auto flex gap-2 pt-5">
                  <AButton variant="ghost" onClick={() => { setErrors({}); setMessage(''); setEditing(toForm(p)); }}><Pencil className="h-4 w-4" aria-hidden="true" /> Edit</AButton>
                  {isAdmin && <AButton variant="danger" onClick={() => remove(p)} aria-label={`Delete ${p.name}`}><Trash2 className="h-4 w-4" aria-hidden="true" /></AButton>}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Drawer
        open={Boolean(editing)}
        title={editing?.id ? 'Edit product' : 'New product'}
        onClose={() => setEditing(null)}
        footer={<div className="flex justify-end gap-2"><AButton variant="ghost" onClick={() => setEditing(null)}>Cancel</AButton><AButton variant="red" onClick={save} disabled={saving}>{saving ? 'Saving…' : 'Save product'}</AButton></div>}
      >
        {editing && (
          <div className="space-y-5">
            <Notice>{message}</Notice>
            <AField label="Name *" error={errors.name}><input className={inputClass} value={editing.name} onChange={set('name')} /></AField>
            <AField label="URL slug" error={errors.slug} hint="Leave blank to generate from the name."><input className={inputClass} value={editing.slug} onChange={set('slug')} /></AField>
            <div className="grid gap-5 sm:grid-cols-2">
              <AField label="Origin" error={errors.origin}><input className={inputClass} value={editing.origin} onChange={set('origin')} /></AField>
              <AField label="Coffee type" error={errors.coffeeType}><input className={inputClass} value={editing.coffeeType} onChange={set('coffeeType')} /></AField>
              <AField label="Roast level" error={errors.roastLevel}>
                <select className={inputClass} value={editing.roastLevel} onChange={set('roastLevel')}>
                  {Object.entries(roastLabels).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                </select>
              </AField>
              <AField label="Format / pack size" error={errors.format}><input className={inputClass} value={editing.format} onChange={set('format')} /></AField>
            </div>
            <AField label="Short description" error={errors.shortDescription}><textarea rows={2} className={inputClass} value={editing.shortDescription} onChange={set('shortDescription')} maxLength={300} /></AField>
            <AField label="Full description" error={errors.description}><textarea rows={5} className={inputClass} value={editing.description} onChange={set('description')} maxLength={4000} /></AField>
            <AField label="Tasting notes" hint="Comma separated, up to 8." error={errors.tastingNotes}><input className={inputClass} value={editing.tastingNotes} onChange={set('tastingNotes')} /></AField>
            <fieldset>
              <legend className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-muted-strong">Flavour profile</legend>
              <p className="mb-3 text-xs text-muted">From 1 (low) to 5 (high). Leave as “Not set” to hide a scale on the site.</p>
              <div className="grid gap-4 sm:grid-cols-2">
                {FLAVOURS.map(({ key, label }) => (
                  <AField key={key} label={label} error={errors[`flavour.${key}`]}>
                    <select className={inputClass} value={editing.flavour[key] ?? ''} onChange={setFlavour(key)}>
                      <option value="">Not set</option>
                      {[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n}</option>)}
                    </select>
                  </AField>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-muted-strong">Best for</legend>
              <p className="mb-3 text-xs text-muted">Used by the filters and the coffee finder on the Our Coffee page.</p>
              <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
                {BREW_METHODS.map(({ value, label }) => (
                  <label key={value} className="flex items-center gap-2"><input type="checkbox" checked={editing.brewMethods.includes(value)} onChange={toggleBrew(value)} /> {label}</label>
                ))}
              </div>
            </fieldset>
            <AField label="Image" error={errors['image.url']}><ImageInput value={editing.imageUrl} onChange={set('imageUrl')} size={IMAGE_SIZES.product} /></AField>
            <AField label="Image alt text" error={errors['image.alt']}><input className={inputClass} value={editing.imageAlt} onChange={set('imageAlt')} /></AField>
            <AField label="Display order"><input type="number" min="0" className={inputClass} value={editing.order} onChange={set('order')} /></AField>
            <div className="flex flex-wrap gap-6 text-sm">
              <label className="flex items-center gap-2"><input type="checkbox" checked={editing.published} onChange={set('published')} /> Published</label>
              <label className="flex items-center gap-2"><input type="checkbox" checked={editing.featured} onChange={set('featured')} /> Featured on homepage</label>
              <label className="flex items-center gap-2"><input type="checkbox" checked={editing.isPlaceholder} onChange={set('isPlaceholder')} /> Placeholder / sample</label>
            </div>
          </div>
        )}
      </Drawer>
    </>
  );
}
