import { useEffect, useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { createGalleryItem, deleteGalleryItem, listGallery, updateGalleryItem } from '../../services/adminService.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { AButton, AField, Card, Drawer, Notice, PageTitle, Spinner, StatusPill, inputClass } from '../../components/admin/ui.jsx';
import ImageInput from '../../components/admin/ImageInput.jsx';
import { GALLERY_SIZE_BY_ASPECT } from '../../content/imageSizes.js';
import { galleryCategories } from '../../data/fallbackContent.js';
import { resolveMediaUrl, titleCase } from '../../utils/format.js';

const empty = { title: '', alt: '', image: '', category: 'coffee', aspect: 'portrait', isConceptual: false, published: true, order: 0 };
const categories = galleryCategories.filter((c) => c.value !== 'all');

export default function GalleryPage() {
  const { isAdmin } = useAuth();
  const [items, setItems] = useState(null);
  const [editing, setEditing] = useState(null);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [saving, setSaving] = useState(false);

  const load = () => listGallery().then((d) => setItems(d.items)).catch((e) => setMessage(e.normalised?.message));
  useEffect(() => { load(); }, []);

  const set = (k) => (e) => setEditing((f) => ({ ...f, [k]: e?.target ? (e.target.type === 'checkbox' ? e.target.checked : e.target.value) : e }));

  const save = async () => {
    setSaving(true);
    setErrors({});
    setMessage('');
    const { id, title, alt, image, category, aspect, isConceptual, published, order } = editing;
    const payload = { title, alt, image, category, aspect, isConceptual, published, order: Number(order) || 0 };
    try {
      if (id) await updateGalleryItem(id, payload);
      else await createGalleryItem(payload);
      setEditing(null);
      load();
    } catch (e) {
      setErrors(e.normalised?.fieldErrors || {});
      setMessage(e.normalised?.message);
    } finally {
      setSaving(false);
    }
  };

  const remove = async (item) => {
    if (!window.confirm(`Delete “${item.title}”?`)) return;
    await deleteGalleryItem(item.id).catch((e) => setMessage(e.normalised?.message));
    load();
  };

  return (
    <>
      <PageTitle
        title="Gallery"
        description="Images shown on the homepage gallery and the Gallery page. Mark Experience Center concept images as conceptual."
        actions={<AButton variant="red" onClick={() => { setErrors({}); setMessage(''); setEditing({ ...empty }); }}><Plus className="h-4 w-4" aria-hidden="true" /> Add image</AButton>}
      />
      {!editing && <Notice>{message}</Notice>}
      {!items ? <Spinner /> : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((item) => (
            <Card key={item.id}>
              <div className="aspect-[4/3] bg-sand/30"><img src={resolveMediaUrl(item.image)} alt={item.alt} className="h-full w-full object-cover" loading="lazy" /></div>
              <div className="p-4">
                <div className="flex flex-wrap gap-2">
                  <StatusPill value={item.published ? 'published' : 'draft'} />
                  {item.isConceptual && <StatusPill value="conceptual" />}
                </div>
                <p className="mt-2 font-medium">{item.title}</p>
                <p className="text-xs text-muted-strong">{titleCase(item.category)} · {item.aspect}</p>
                <div className="mt-4 flex gap-2">
                  <AButton variant="ghost" onClick={() => { setErrors({}); setMessage(''); setEditing({ ...empty, ...item }); }}><Pencil className="h-4 w-4" aria-hidden="true" /> Edit</AButton>
                  {isAdmin && <AButton variant="danger" onClick={() => remove(item)} aria-label={`Delete ${item.title}`}><Trash2 className="h-4 w-4" aria-hidden="true" /></AButton>}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Drawer
        open={Boolean(editing)}
        title={editing?.id ? 'Edit image' : 'New image'}
        onClose={() => setEditing(null)}
        footer={<div className="flex justify-end gap-2"><AButton variant="ghost" onClick={() => setEditing(null)}>Cancel</AButton><AButton variant="red" onClick={save} disabled={saving}>{saving ? 'Saving…' : 'Save image'}</AButton></div>}
      >
        {editing && (
          <div className="space-y-5">
            <Notice>{message}</Notice>
            <AField label="Title *" error={errors.title}><input className={inputClass} value={editing.title} onChange={set('title')} /></AField>
            <div className="grid gap-5 sm:grid-cols-2">
              <AField label="Category" error={errors.category}>
                <select className={inputClass} value={editing.category} onChange={set('category')}>
                  {categories.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
                </select>
              </AField>
              <AField label="Shape" error={errors.aspect}>
                <select className={inputClass} value={editing.aspect} onChange={set('aspect')}>
                  <option value="portrait">Portrait</option><option value="landscape">Landscape</option><option value="square">Square</option>
                </select>
              </AField>
            </div>
            <div><AField label="Image *" error={errors.image} hint="The recommended size follows the Shape chosen above."><ImageInput value={editing.image} onChange={set('image')} size={GALLERY_SIZE_BY_ASPECT[editing.aspect]} /></AField></div>
            <AField label="Alt text *" error={errors.alt} hint="Describe the image for screen readers and search engines."><input className={inputClass} value={editing.alt} onChange={set('alt')} /></AField>
            <AField label="Display order"><input type="number" min="0" className={inputClass} value={editing.order} onChange={set('order')} /></AField>
            <div className="flex flex-wrap gap-6 text-sm">
              <label className="flex items-center gap-2"><input type="checkbox" checked={editing.published} onChange={set('published')} /> Published</label>
              <label className="flex items-center gap-2"><input type="checkbox" checked={editing.isConceptual} onChange={set('isConceptual')} /> Conceptual visual</label>
            </div>
          </div>
        )}
      </Drawer>
    </>
  );
}
