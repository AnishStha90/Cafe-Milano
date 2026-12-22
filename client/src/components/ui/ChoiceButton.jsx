import cn from '../../utils/cn.js';

/** Selectable option used by the coffee filters. */
export default function ChoiceButton({ active, children, ...rest }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={cn(
        'min-h-11 shrink-0 whitespace-nowrap border px-4 text-sm transition-colors duration-300',
        active ? 'border-espresso bg-espresso text-cream' : 'border-espresso/20 text-espresso hover:border-espresso'
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
