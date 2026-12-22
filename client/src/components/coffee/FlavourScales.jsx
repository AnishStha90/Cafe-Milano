import cn from '../../utils/cn.js';
import { flavourScales, roastLabels, roastScore } from '../../utils/coffee.js';

function Scale({ label, value, text, dark }) {
  return (
    <div className="grid grid-cols-[6.5rem_1fr] items-center gap-x-4 gap-y-1">
      <dt className={cn('text-[0.85rem]', dark ? 'text-cream/75' : 'text-muted-strong')}>{label}</dt>
      <dd className="flex items-center gap-3">
        <span aria-hidden="true" className="flex flex-1 gap-1">
          {[1, 2, 3, 4, 5].map((step) => (
            <span
              key={step}
              className={cn('h-1.5 flex-1', step <= value ? (dark ? 'bg-sand' : 'bg-coffee-brown') : dark ? 'bg-cream/15' : 'bg-espresso/12')}
            />
          ))}
        </span>
        <span className={text ? cn('w-24 text-[0.8rem]', dark ? 'text-cream/75' : 'text-muted-strong') : 'sr-only'}>{text || `${value} out of 5`}</span>
      </dd>
    </div>
  );
}

/** Roast (light to dark) and flavour scales. Renders nothing for values that are not confirmed. */
export default function FlavourScales({ product, roastOnly = false, dark = false, className }) {
  const roast = roastScore(product.roastLevel);
  const flavours = roastOnly ? [] : flavourScales(product);
  if (!roast && !flavours.length) return null;

  return (
    <dl className={cn('space-y-3', className)}>
      {roast > 0 && <Scale label="Roast" value={roast} text={roastLabels[product.roastLevel]} dark={dark} />}
      {flavours.map((f) => <Scale key={f.key} label={f.label} value={f.value} dark={dark} />)}
    </dl>
  );
}
