import { useEffect, useRef, useState } from 'react';
import { AlertTriangle, CheckCircle2, ImageIcon, Upload, X } from 'lucide-react';
import { uploadImage } from '../../services/adminService.js';
import { resolveMediaUrl } from '../../utils/format.js';
import { describeSize } from '../../content/imageSizes.js';
import { AButton, inputClass } from './ui.jsx';

/** Compares an image's real size with the recommended size for its slot. */
function checkSize(natural, size) {
  if (!natural || !size) return null;
  const tooSmall = natural.width < size.width * 0.6 || natural.height < size.height * 0.6;
  const want = size.width / size.height;
  const got = natural.width / natural.height;
  const shapeOff = Math.abs(got - want) / want > 0.2;
  if (tooSmall) return { ok: false, text: `This image is ${natural.width} × ${natural.height} px, smaller than recommended, so it may look blurry.` };
  if (shapeOff) return { ok: false, text: `This image is ${natural.width} × ${natural.height} px. Its shape differs from the recommended one, so the edges will be cropped.` };
  return { ok: true, text: `${natural.width} × ${natural.height} px — good size.` };
}

/**
 * Image field: paste a URL or upload a file (JPG/PNG/WebP/AVIF, max 5 MB) to the API.
 * `size` (from content/imageSizes.js) shows the recommended dimensions and checks the chosen image.
 */
export default function ImageInput({ value, onChange, size, allowClear = false }) {
  const fileRef = useRef(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [natural, setNatural] = useState(null);

  useEffect(() => setNatural(null), [value]);

  const onFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setError('This file is larger than 5 MB. Please compress it first (see Help → Images).');
      e.target.value = '';
      return;
    }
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

  const status = checkSize(natural, size);

  return (
    <div>
      {size && (
        <p className="mb-2 flex items-start gap-2 bg-sand/25 px-3 py-2 text-xs text-coffee-brown">
          <ImageIcon className="mt-px h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>
            <strong className="font-semibold">Recommended size:</strong> {describeSize(size)}
          </span>
        </p>
      )}
      <div className="flex gap-2">
        <input className={inputClass} placeholder="https://… or /uploads/…" value={value || ''} onChange={(e) => onChange(e.target.value)} />
        <AButton variant="ghost" onClick={() => fileRef.current?.click()} disabled={busy}>
          <Upload className="h-4 w-4" aria-hidden="true" /> {busy ? 'Uploading…' : 'Upload'}
        </AButton>
        {allowClear && value && (
          <AButton variant="ghost" onClick={() => onChange('')} aria-label="Remove image">
            <X className="h-4 w-4" aria-hidden="true" />
          </AButton>
        )}
        <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp,image/avif" className="hidden" onChange={onFile} />
      </div>
      {error && <p className="mt-1 text-xs text-milano-red-deep">{error}</p>}
      {value && (
        <img
          src={resolveMediaUrl(value)}
          alt=""
          onLoad={(e) => setNatural({ width: e.currentTarget.naturalWidth, height: e.currentTarget.naturalHeight })}
          className={`mt-3 h-32 w-full ${size?.transparent ? 'bg-espresso object-contain p-3' : 'object-cover'}`}
        />
      )}
      {status && (
        <p className={`mt-1.5 flex items-start gap-1.5 text-xs ${status.ok ? 'text-coffee-green-deep' : 'text-milano-red-deep'}`}>
          {status.ok ? <CheckCircle2 className="mt-px h-3.5 w-3.5 shrink-0" aria-hidden="true" /> : <AlertTriangle className="mt-px h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
          {status.text}
        </p>
      )}
    </div>
  );
}
