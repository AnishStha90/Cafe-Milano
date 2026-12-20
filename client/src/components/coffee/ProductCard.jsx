import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Img from '../ui/Img.jsx';
import PlaceholderBadge from '../ui/PlaceholderBadge.jsx';
import { roastLabels } from '../../data/fallbackContent.js';
import cn from '../../utils/cn.js';

/** Editorial product presentation — image-led, with a quiet specification list. */
export default function ProductCard({ product, index = 0, className, dark = false, sizes = '(min-width: 1024px) 30vw, 90vw' }) {
  const spec = [
    { label: 'Origin', value: product.origin },
    { label: 'Type', value: product.coffeeType },
    { label: 'Roast', value: roastLabels[product.roastLevel] || product.roastLevel },
  ];

  return (
    <article className={cn('group relative', className)}>
      <Link to={`/our-coffee/${product.slug}`} data-cursor="View" className="block focus-visible:outline-offset-8" aria-label={`${product.name} — view details`}>
        <div className="media-frame aspect-[4/5]">
          <Img
            src={product.image?.url}
            alt={product.image?.alt || product.name}
            sizes={sizes}
            className="h-full w-full object-cover transition-transform duration-[1.4s] ease-[var(--ease-editorial)] group-hover:scale-[1.07]"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-espresso/0 to-transparent opacity-60 transition-opacity duration-700 group-hover:opacity-90" />
          <span aria-hidden="true" className="absolute left-5 top-4 font-display text-4xl italic text-cream drop-shadow-[0_2px_12px_rgb(0_0_0/0.5)]">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-milano-red transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:scale-x-100" />
          <span aria-hidden="true" className="absolute bottom-5 right-5 grid h-12 w-12 translate-y-3 place-items-center rounded-full bg-cream text-espresso opacity-0 transition-all duration-500 ease-[var(--ease-editorial)] group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
            <ArrowUpRight className="h-5 w-5" />
          </span>
          {product.isPlaceholder && (
            <span className="absolute bottom-5 left-5">
              <PlaceholderBadge dark className="bg-espresso/60 backdrop-blur-sm" />
            </span>
          )}
        </div>
      </Link>

      <div className="pt-6">
        <h3 className={cn('display-sm', dark ? 'text-cream' : 'text-espresso')}>
          <Link to={`/our-coffee/${product.slug}`} className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-700 group-hover:bg-[length:100%_1px]">
            {product.name}
          </Link>
        </h3>
        <dl className={cn('mt-5 grid grid-cols-3 gap-4 border-t pt-4', dark ? 'border-cream/15' : 'border-espresso/12')}>
          {spec.map((s) => (
            <div key={s.label}>
              <dt className={cn('eyebrow text-[0.6rem]', dark ? 'text-sand/80' : 'text-coffee-brown')}>{s.label}</dt>
              <dd className={cn('mt-1.5 text-[0.85rem] leading-snug', dark ? 'text-cream/80' : 'text-espresso/80')}>{s.value}</dd>
            </div>
          ))}
        </dl>
        {product.shortDescription && (
          <p className={cn('mt-4 text-[0.92rem] leading-relaxed', dark ? 'text-cream/65' : 'text-muted-strong')}>{product.shortDescription}</p>
        )}
      </div>
    </article>
  );
}
