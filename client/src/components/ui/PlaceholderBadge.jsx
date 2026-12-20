import cn from '../../utils/cn.js';

/** Visible marker for sample content that must be replaced with verified business information. */
export default function PlaceholderBadge({ children = 'Sample · to be replaced', className, dark = false }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 border px-2.5 py-1 font-ui text-[0.62rem] font-semibold uppercase tracking-[0.18em]',
        dark ? 'border-sand/40 text-sand' : 'border-coffee-brown/30 text-coffee-brown',
        className
      )}
    >
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-coffee-green" />
      {children}
    </span>
  );
}
