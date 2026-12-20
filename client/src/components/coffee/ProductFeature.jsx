import { Link } from 'react-router-dom';
import Img from '../ui/Img.jsx';
import Button, { TextLink } from '../ui/Button.jsx';
import PlaceholderBadge from '../ui/PlaceholderBadge.jsx';
import { roastLabels } from '../../data/fallbackContent.js';
import cn from '../../utils/cn.js';

/** Full-width editorial product row used on the Our Coffee page. Alternates image side. */
export default function ProductFeature({ product, index }) {
  const reverse = index % 2 === 1;
  const spec = [
    { label: 'Origin', value: product.origin },
    { label: 'Coffee type', value: product.coffeeType },
    { label: 'Roast level', value: roastLabels[product.roastLevel] || product.roastLevel },
    { label: 'Format', value: product.format || 'To be confirmed' },
  ];

  return (
    <article id={product.slug} aria-labelledby={`${product.slug}-title`} className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-12 lg:gap-10">
      <Link
        to={`/our-coffee/${product.slug}`}
        data-cursor="View"
        aria-label={`${product.name} — view details`}
        className={cn('group block lg:col-span-6', reverse && 'lg:order-2 lg:col-start-7')}
      >
        <div data-reveal="mask" className="media-frame aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5]">
          <Img
            src={product.image?.url}
            alt={product.image?.alt || product.name}
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="h-full w-full object-cover transition-transform duration-[1.6s] ease-[var(--ease-editorial)] group-hover:scale-[1.05]"
          />
        </div>
      </Link>

      <div className={cn('lg:col-span-5', reverse ? 'lg:order-1 lg:col-start-1' : 'lg:col-start-8')}>
        <div data-reveal="up" className="flex flex-wrap items-center gap-4">
          <span className="font-display text-5xl italic leading-none text-sand">{String(index + 1).padStart(2, '0')}</span>
          {product.isPlaceholder && <PlaceholderBadge />}
        </div>
        <h3 id={`${product.slug}-title`} data-reveal="up" className="display-md mt-6 text-espresso">{product.name}</h3>
        <p data-reveal="up" className="body-copy mt-5 text-muted-strong">{product.description || product.shortDescription}</p>

        <dl data-reveal="up" className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-espresso/12 pt-6">
          {spec.map((s) => (
            <div key={s.label}>
              <dt className="eyebrow text-[0.6rem] text-coffee-brown">{s.label}</dt>
              <dd className="mt-1.5 text-[0.95rem] text-espresso/85">{s.value}</dd>
            </div>
          ))}
        </dl>

        {product.tastingNotes?.length > 0 && (
          <div data-reveal="up" className="mt-6">
            <p className="eyebrow text-[0.6rem] text-coffee-brown">Tasting notes</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {product.tastingNotes.map((n, i) => (
                <li key={i} className="border border-espresso/15 px-3 py-1.5 text-xs text-espresso/80">{n}</li>
              ))}
            </ul>
          </div>
        )}

        <div data-reveal="up" className="mt-10 flex flex-wrap items-center gap-6">
          <Button to={`/our-coffee/${product.slug}`} variant="dark">View Details</Button>
          <TextLink to="/contact#business-enquiry">Enquire</TextLink>
        </div>
      </div>
    </article>
  );
}
