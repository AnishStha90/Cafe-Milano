import { useEffect } from 'react';
import { LoaderCircle, X } from 'lucide-react';
import cn from '../../utils/cn.js';

export function PageTitle({ title, description, actions }) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="font-display text-3xl text-espresso md:text-4xl">{title}</h1>
        {description && <p className="mt-2 max-w-2xl text-sm text-muted-strong">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

export function AButton({ variant = 'dark', className, children, ...rest }) {
  const styles = {
    dark: 'bg-espresso text-cream hover:bg-coffee-brown',
    red: 'bg-milano-red text-white hover:bg-milano-red-deep',
    ghost: 'border border-espresso/20 text-espresso hover:border-espresso',
    danger: 'border border-milano-red/40 text-milano-red-deep hover:bg-milano-red hover:text-white',
  };
  return (
    <button type="button" className={cn('inline-flex min-h-10 items-center justify-center gap-2 px-4 text-sm font-medium transition-colors disabled:opacity-50', styles[variant], className)} {...rest}>
      {children}
    </button>
  );
}

export function Card({ className, children }) {
  return <div className={cn('border border-espresso/10 bg-white', className)}>{children}</div>;
}

export function Spinner({ className }) {
  return <LoaderCircle aria-label="Loading" className={cn('h-5 w-5 animate-spin text-coffee-brown', className)} />;
}

export function StatusPill({ value }) {
  const map = {
    new: 'bg-milano-red/10 text-milano-red-deep',
    'in-progress': 'bg-sand/50 text-coffee-brown',
    resolved: 'bg-coffee-green/10 text-coffee-green-deep',
    archived: 'bg-espresso/5 text-muted-strong',
    subscribed: 'bg-coffee-green/10 text-coffee-green-deep',
    unsubscribed: 'bg-espresso/5 text-muted-strong',
    true: 'bg-coffee-green/10 text-coffee-green-deep',
    false: 'bg-espresso/5 text-muted-strong',
  };
  return <span className={cn('inline-flex px-2 py-0.5 text-xs font-medium capitalize', map[String(value)] || 'bg-espresso/5')}>{String(value).replace('-', ' ')}</span>;
}

export function Drawer({ open, title, onClose, children, footer }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label={title}>
      <div className="absolute inset-0 bg-espresso/40" onClick={onClose} aria-hidden="true" />
      <div className="relative flex h-full w-full max-w-xl flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-espresso/10 px-6 py-4">
          <h2 className="font-display text-xl">{title}</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="grid h-10 w-10 place-items-center"><X className="h-5 w-5" /></button>
        </div>
        <div className="flex-1 overflow-y-auto px-6 py-6">{children}</div>
        {footer && <div className="border-t border-espresso/10 px-6 py-4">{footer}</div>}
      </div>
    </div>
  );
}

export function AField({ label, error, children, hint }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-strong">{label}</span>
      {children}
      {error ? <span className="mt-1 block text-xs text-milano-red-deep">{error}</span> : hint ? <span className="mt-1 block text-xs text-muted">{hint}</span> : null}
    </label>
  );
}

export const inputClass = 'w-full border border-espresso/15 bg-white px-3 py-2.5 text-sm focus:border-espresso focus:outline-none';

export function Notice({ type = 'error', children }) {
  if (!children) return null;
  return (
    <p role={type === 'error' ? 'alert' : 'status'} className={cn('border-l-2 px-3 py-2 text-sm', type === 'error' ? 'border-milano-red bg-milano-red/5' : 'border-coffee-green bg-coffee-green/5')}>
      {children}
    </p>
  );
}
