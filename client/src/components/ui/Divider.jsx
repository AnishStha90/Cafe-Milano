import cn from '../../utils/cn.js';

/** Animated section divider: two hairlines that draw in around a small green bean mark. */
export default function Divider({ className, dark = false }) {
  return (
    <div className={cn('container-editorial', className)} aria-hidden="true">
      <div className="flex items-center gap-5">
        <span data-reveal="line" className={cn('h-px flex-1', dark ? 'bg-cream/20' : 'bg-espresso/15')} />
        <svg viewBox="0 0 40 56" className="h-4 w-3 text-coffee-green" data-reveal="up">
          <ellipse cx="20" cy="28" rx="17" ry="25" fill="currentColor" />
          <path d="M20 5c-6 8 6 15 0 23s6 15 0 23" fill="none" stroke="#F7F1E7" strokeWidth="3" strokeLinecap="round" />
        </svg>
        <span data-reveal="line" className={cn('h-px flex-1', dark ? 'bg-cream/20' : 'bg-espresso/15')} />
      </div>
    </div>
  );
}
