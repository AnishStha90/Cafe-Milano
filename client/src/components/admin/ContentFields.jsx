import { useId } from 'react';
import { ArrowDown, ArrowUp, Plus, Trash2 } from 'lucide-react';
import ImageInput from './ImageInput.jsx';
import SplitWords from '../../animations/SplitWords.jsx';
import { getPath, setPath } from '../../content/utils.js';
import cn from '../../utils/cn.js';

const control =
  'w-full rounded-md border bg-white px-3.5 py-2.5 text-[0.95rem] text-espresso placeholder:text-muted/70 transition-shadow focus:border-espresso focus:outline-none focus:ring-4 focus:ring-espresso/5';
const controlClass = (error) => cn(control, error ? 'border-milano-red' : 'border-espresso/20');
const iconButton = 'grid h-9 w-9 place-items-center rounded-md text-muted-strong transition-colors hover:bg-espresso/5 hover:text-espresso disabled:pointer-events-none disabled:opacity-25';

const SITE_LINKS = ['/', '/about', '/our-coffee', '/our-coffee#collection', '/experience-center', '/experience-center#notify', '/gallery', '/contact', '/contact#business-enquiry'];

/** Suggestions for every link box. Rendered once per editor. */
export function LinkSuggestions() {
  return (
    <datalist id="site-links">
      {SITE_LINKS.map((l) => <option key={l} value={l} />)}
    </datalist>
  );
}

function Shell({ id, label, hint, error, children }) {
  const Label = id ? 'label' : 'p';
  return (
    <div data-invalid={error ? '' : undefined}>
      <Label {...(id ? { htmlFor: id } : {})} className="mb-1.5 block text-sm font-semibold text-espresso">{label}</Label>
      {children}
      {error && <p id={id && `${id}-error`} role="alert" className="mt-1.5 text-sm text-milano-red-deep">{error}</p>}
      {hint && !error && <p className="mt-1.5 text-[0.8rem] leading-relaxed text-muted-strong">{hint}</p>}
    </div>
  );
}

function ItemButtons({ name, index, count, onMove, onRemove }) {
  return (
    <div className="flex shrink-0">
      <button type="button" className={iconButton} disabled={index === 0} onClick={() => onMove(-1)} aria-label={`Move ${name} up`}><ArrowUp className="h-4 w-4" aria-hidden="true" /></button>
      <button type="button" className={iconButton} disabled={index === count - 1} onClick={() => onMove(1)} aria-label={`Move ${name} down`}><ArrowDown className="h-4 w-4" aria-hidden="true" /></button>
      {onRemove && <button type="button" className={cn(iconButton, 'hover:bg-milano-red/10 hover:text-milano-red-deep')} onClick={onRemove} aria-label={`Remove ${name}`}><Trash2 className="h-4 w-4" aria-hidden="true" /></button>}
    </div>
  );
}

function AddButton({ onClick, children }) {
  return (
    <button type="button" onClick={onClick} className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-md border border-dashed border-espresso/25 text-sm font-medium text-espresso transition-colors hover:border-espresso hover:bg-cream/60">
      <Plus className="h-4 w-4" aria-hidden="true" /> {children}
    </button>
  );
}

const swap = (arr, i, dir) => {
  const next = [...arr];
  [next[i], next[i + dir]] = [next[i + dir], next[i]];
  return next;
};
const without = (arr, i) => arr.filter((_, j) => j !== i);
const replace = (arr, i, value) => arr.map((x, j) => (j === i ? value : x));
const emptyItem = (fields) => fields.reduce((acc, f) => setPath(acc, f.path, f.type === 'select' ? f.options[0] : ''), {});

/** One editable field from content/schema.js. `path` is its full path, used to look up its error. */
export default function ContentField({ field, path, value, onChange, errors }) {
  const id = useId();
  const { type, label, hint } = field;
  const error = errors[path];
  const shared = { id, 'aria-invalid': error ? true : undefined, 'aria-describedby': error ? `${id}-error` : undefined, className: controlClass(error) };

  if (type === 'textarea') {
    return (
      <Shell id={id} label={label} hint={hint} error={error}>
        <textarea {...shared} rows={3} className={cn(shared.className, 'leading-relaxed [field-sizing:content] min-h-[5.5rem]')} value={value ?? ''} onChange={(e) => onChange(e.target.value)} />
      </Shell>
    );
  }

  if (type === 'title') {
    return (
      <Shell id={id} label={label} hint={hint} error={error}>
        <input {...shared} value={value ?? ''} onChange={(e) => onChange(e.target.value)} />
        {value && <SplitWords as="p" parts={value} className="mt-2.5 font-display text-xl text-espresso" accentClassName="italic-accent text-milano-red" />}
      </Shell>
    );
  }

  if (type === 'select') {
    return (
      <Shell id={id} label={label} hint={hint} error={error}>
        <select {...shared} className={cn(shared.className, 'capitalize')} value={value ?? ''} onChange={(e) => onChange(e.target.value)}>
          {field.options.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      </Shell>
    );
  }

  if (type === 'link') {
    const v = value || {};
    return (
      <Shell label={label} hint={hint} error={error}>
        <div className="grid gap-2 sm:grid-cols-2">
          <input className={controlClass()} placeholder="Button text" value={v.label ?? ''} onChange={(e) => onChange({ ...v, label: e.target.value })} aria-label={`${label}: text`} />
          <input className={controlClass(error)} list="site-links" placeholder="Goes to: /page or https://…" value={v.to ?? ''} onChange={(e) => onChange({ ...v, to: e.target.value })} aria-label={`${label}: link`} aria-invalid={error ? true : undefined} />
        </div>
      </Shell>
    );
  }

  if (type === 'image') {
    const v = value || {};
    return (
      <Shell label={label} hint={hint} error={error}>
        <ImageInput value={v.src} onChange={(src) => onChange({ ...v, src })} size={field.size} label={label} allowClear compact />
        <input className={cn(controlClass(), 'mt-2')} placeholder="Describe the photo in a few words" value={v.alt ?? ''} onChange={(e) => onChange({ ...v, alt: e.target.value })} aria-label={`${label}: description for screen readers and Google`} />
      </Shell>
    );
  }

  if (type === 'list') {
    const items = Array.isArray(value) ? value : [];
    return (
      <Shell label={label} hint={hint} error={error}>
        <div className="space-y-2">
          {items.map((item, i) => (
            <div key={i} className="flex items-start gap-1">
              <textarea rows={1} className={cn(controlClass(), 'min-w-0 resize-none [field-sizing:content]')} value={item} onChange={(e) => onChange(replace(items, i, e.target.value))} aria-label={`${label} ${i + 1}`} />
              <ItemButtons name={`${label} ${i + 1}`} index={i} count={items.length} onMove={(dir) => onChange(swap(items, i, dir))} onRemove={() => onChange(without(items, i))} />
            </div>
          ))}
          <AddButton onClick={() => onChange([...items, ''])}>Add line</AddButton>
        </div>
      </Shell>
    );
  }

  if (type === 'repeater') {
    const items = Array.isArray(value) ? value : [];
    // Short items such as menu links sit on one row; longer ones stack.
    const inline = field.fields.length === 2 && field.fields.every((f) => f.type === 'text');
    return (
      <Shell label={label} hint={hint} error={error}>
        <div className="space-y-3">
          {items.map((item, i) => (
            <div key={i} className="rounded-md bg-[#f8f4ec] p-4 pt-2.5">
              <div className="mb-1.5 flex items-center justify-between gap-3">
                <p className="truncate text-sm text-muted-strong">{field.itemLabel} {i + 1}</p>
                <ItemButtons name={`${field.itemLabel} ${i + 1}`} index={i} count={items.length} onMove={(dir) => onChange(swap(items, i, dir))} onRemove={field.fixed ? undefined : () => onChange(without(items, i))} />
              </div>
              <div className={cn('grid gap-4', inline && 'sm:grid-cols-2')}>
                {field.fields.map((sub) => (
                  <ContentField key={sub.path} field={inline ? { ...sub, hint: undefined } : sub} path={`${path}.${i}.${sub.path}`} errors={errors} value={getPath(item, sub.path)} onChange={(v) => onChange(replace(items, i, setPath(item, sub.path, v)))} />
                ))}
              </div>
            </div>
          ))}
          {!field.fixed && <AddButton onClick={() => onChange([...items, emptyItem(field.fields)])}>Add {field.itemLabel?.toLowerCase()}</AddButton>}
        </div>
      </Shell>
    );
  }

  return (
    <Shell id={id} label={label} hint={hint} error={error}>
      <input {...shared} type={type === 'email' ? 'email' : type === 'url' ? 'url' : 'text'} list={field.path === 'to' ? 'site-links' : undefined} value={value ?? ''} onChange={(e) => onChange(e.target.value)} />
    </Shell>
  );
}
