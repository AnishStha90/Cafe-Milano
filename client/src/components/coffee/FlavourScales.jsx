import { useRef } from 'react';
import { gsap } from '../../animations/gsap.js';
import useGsap from '../../animations/useGsap.js';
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
              data-filled={step <= value || undefined}
              className={cn('h-1.5 flex-1 origin-left', step <= value ? (dark ? 'bg-sand' : 'bg-coffee-brown') : dark ? 'bg-cream/15' : 'bg-espresso/12')}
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
  const ref = useRef(null);
  const roast = roastScore(product.roastLevel);
  const flavours = roastOnly ? [] : flavourScales(product);
  // The scales fill from left to right when they come into view.
  useGsap(
    ref,
    (root) => {
      const bars = root.querySelectorAll('[data-filled]');
      if (bars.length) gsap.from(bars, { scaleX: 0, duration: 0.4, ease: 'power2.out', stagger: 0.035, scrollTrigger: { trigger: root, start: 'top 95%', toggleActions: 'play none none none' } });
    },
    [product.slug]
  );
  if (!roast && !flavours.length) return null;

  return (
    <dl ref={ref} className={cn('space-y-3', className)}>
      {roast > 0 && <Scale label="Roast" value={roast} text={roastLabels[product.roastLevel]} dark={dark} />}
      {flavours.map((f) => <Scale key={f.key} label={f.label} value={f.value} dark={dark} />)}
    </dl>
  );
}
