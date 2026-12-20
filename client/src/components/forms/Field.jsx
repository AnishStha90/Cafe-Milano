import { useId } from 'react';
import { ChevronDown } from 'lucide-react';
import cn from '../../utils/cn.js';

function Shell({ id, label, required, error, hint, children, className, dark }) {
  return (
    <div className={cn('relative', className)}>
      <label htmlFor={id} className={cn('eyebrow block text-[0.66rem]', dark ? 'text-sand' : 'text-muted-strong')}>
        {label}
        {required ? <span className="text-milano-red" aria-hidden="true"> *</span> : <span className="ml-2 normal-case tracking-normal opacity-70">(optional)</span>}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className={cn('mt-2 text-sm', dark ? 'text-[#ff8a7a]' : 'text-milano-red-deep')}>
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className={cn('mt-2 text-xs', dark ? 'text-cream/55' : 'text-muted-strong')}>{hint}</p>
      ) : null}
    </div>
  );
}

export function TextField({ label, name, error, required, hint, className, dark, type = 'text', ...rest }) {
  const id = useId();
  return (
    <Shell id={id} label={label} required={required} error={error} hint={hint} className={className} dark={dark}>
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
        className="field-input"
        {...rest}
      />
    </Shell>
  );
}

export function TextArea({ label, name, error, required, hint, className, dark, rows = 5, ...rest }) {
  const id = useId();
  return (
    <Shell id={id} label={label} required={required} error={error} hint={hint} className={className} dark={dark}>
      <textarea
        id={id}
        name={name}
        rows={rows}
        required={required}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
        className="field-input resize-y"
        {...rest}
      />
    </Shell>
  );
}

export function SelectField({ label, name, error, required, options, placeholder = 'Please select', className, dark, ...rest }) {
  const id = useId();
  return (
    <Shell id={id} label={label} required={required} error={error} className={className} dark={dark}>
      <div className="relative">
        <select
          id={id}
          name={name}
          required={required}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? `${id}-error` : undefined}
          className={cn('field-input cursor-pointer appearance-none pr-8', dark && '[&>option]:text-espresso')}
          {...rest}
        >
          <option value="">{placeholder}</option>
          {options.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
        <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-0 top-1/2 h-4 w-4 -translate-y-1/2 opacity-60" />
      </div>
    </Shell>
  );
}

/** Hidden honeypot field: real visitors never see or fill it. */
export function Honeypot({ value, onChange }) {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        Website
        <input type="text" name="website" tabIndex={-1} autoComplete="off" value={value || ''} onChange={onChange} />
      </label>
    </div>
  );
}
