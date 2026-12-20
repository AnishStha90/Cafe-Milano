import { useRef, useState } from 'react';
import { Upload } from 'lucide-react';
import { uploadImage } from '../../services/adminService.js';
import { resolveMediaUrl } from '../../utils/format.js';
import { AButton, inputClass } from './ui.jsx';

/** Image field: paste a URL or upload a file (JPG/PNG/WebP/AVIF, max 5 MB) to the API. */
export default function ImageInput({ value, onChange }) {
  const fileRef = useRef(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const onFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    setError('');
    try {
      onChange(await uploadImage(file));
    } catch (err) {
      setError(err.normalised?.message || 'Upload failed');
    } finally {
      setBusy(false);
      e.target.value = '';
    }
  };

  return (
    <div>
      <div className="flex gap-2">
        <input className={inputClass} placeholder="https://… or /uploads/…" value={value || ''} onChange={(e) => onChange(e.target.value)} />
        <AButton variant="ghost" onClick={() => fileRef.current?.click()} disabled={busy}>
          <Upload className="h-4 w-4" aria-hidden="true" /> {busy ? 'Uploading…' : 'Upload'}
        </AButton>
        <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp,image/avif" className="hidden" onChange={onFile} />
      </div>
      {error && <p className="mt-1 text-xs text-milano-red-deep">{error}</p>}
      {value && <img src={resolveMediaUrl(value)} alt="" className="mt-3 h-32 w-full object-cover" />}
    </div>
  );
}
