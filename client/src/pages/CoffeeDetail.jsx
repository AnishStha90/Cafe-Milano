import { useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Seo from '../components/ui/Seo.jsx';
import Img from '../components/ui/Img.jsx';
import Button from '../components/ui/Button.jsx';
import PlaceholderBadge from '../components/ui/PlaceholderBadge.jsx';
import ProductCard from '../components/coffee/ProductCard.jsx';
import PageLoader from '../components/ui/PageLoader.jsx';
import { Eyebrow } from '../components/ui/SectionHeading.jsx';
import useReveal from '../animations/useReveal.js';
import useApiResource from '../hooks/useApiResource.js';
import { getProduct, getProducts } from '../services/contentService.js';
import { fallbackProducts } from '../data/fallbackContent.js';
import { BREW_METHODS, flavourScales, roastLabels } from '../utils/coffee.js';
import FlavourScales from '../components/coffee/FlavourScales.jsx';
import { useContent } from '../content/ContentContext.jsx';
import SplitWords from '../animations/SplitWords.jsx';
import NotFound from './NotFound.jsx';

export default function CoffeeDetail() {
  const { slug } = useParams();
  const ref = useRef(null);
  const { general, ourCoffee } = useContent();
  const t = ourCoffee.detail;
  const fallback = fallbackProducts.find((p) => p.slug === slug) || null;
  const { data: product, loading, error } = useApiResource((config) => getProduct(slug, config), fallback, [slug]);
  const { data: all } = useApiResource((config) => getProducts(undefined, config), fallbackProducts);
  useReveal(ref, [loading, slug]);

  if (loading && !product) return <PageLoader />;
  if (!product || (error?.status === 404 && !fallback)) return <NotFound />;

  const related = all.filter((p) => p.slug !== product.slug).slice(0, 3);
  const bestFor = BREW_METHODS.filter((b) => product.brewMethods?.includes(b.value)).map((b) => b.label);
  const spec = [
    { label: 'Origin', value: product.origin },
    { label: 'Coffee type', value: product.coffeeType },
    { label: 'Roast level', value: roastLabels[product.roastLevel] || product.roastLevel },
    { label: 'Format', value: product.format || 'To be confirmed' },
    ...(bestFor.length ? [{ label: 'Best for', value: bestFor.join(', ') }] : []),
  ];

  return (
    <>
      <Seo
        title={product.name}
        description={product.shortDescription || general.seoDescription}
        image={product.image?.url}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: product.name,
          description: product.shortDescription,
          image: product.image?.url,
          brand: { '@type': 'Brand', name: general.siteName },
        }}
      />
      <div ref={ref} className="bg-cream pt-28 md:pt-36">
        <div className="container-editorial">
          <Link to="/our-coffee" className="group inline-flex min-h-11 items-center gap-2 font-ui text-xs font-semibold uppercase tracking-[0.18em] text-muted-strong hover:text-espresso">
            <ArrowLeft aria-hidden="true" className="h-4 w-4 transition-transform group-hover:-translate-x-1" /> {t.backLink}
          </Link>
        </div>

        <article className="container-editorial grid gap-12 pb-24 pt-8 lg:grid-cols-12 lg:gap-10 lg:pb-36">
          <div className="lg:col-span-6">
            <div data-reveal="photo" className="media-frame aspect-[4/5] lg:sticky lg:top-28">
              <Img src={product.image?.url} alt={product.image?.alt || product.name} priority sizes="(min-width: 1024px) 45vw, 100vw" className="h-full w-full object-cover" />
            </div>
          </div>
          <div className="lg:col-span-5 lg:col-start-8 lg:pt-10">
            <div data-reveal="up" className="flex flex-wrap items-center gap-4">
              <Eyebrow>{t.eyebrow}</Eyebrow>
              {product.isPlaceholder && <PlaceholderBadge />}
            </div>
            <h1 data-reveal="up" className="display-lg mt-6 text-espresso">{product.name}</h1>
            <p data-reveal="up" className="lead mt-6 text-espresso/80">{product.shortDescription}</p>

            <dl data-reveal="up" className="mt-10 divide-y divide-espresso/12 border-y border-espresso/12">
              {spec.map((s) => (
                <div key={s.label} className="flex items-baseline justify-between gap-6 py-4">
                  <dt className="eyebrow text-[0.62rem] text-coffee-brown">{s.label}</dt>
                  <dd className="text-right text-[0.95rem] text-espresso/85">{s.value}</dd>
                </div>
              ))}
            </dl>

            {product.description && <p data-reveal="up" className="body-copy mt-10 text-muted-strong">{product.description}</p>}

            {flavourScales(product).length > 0 && (
              <div data-reveal="up" className="mt-10">
                <h2 className="eyebrow text-[0.62rem] text-coffee-brown">{t.flavourHeading}</h2>
                <FlavourScales product={product} className="mt-5" />
              </div>
            )}

            {product.tastingNotes?.length > 0 && (
              <div data-reveal="up" className="mt-10">
                <h2 className="eyebrow text-[0.62rem] text-coffee-brown">{t.tastingNotesHeading}</h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {product.tastingNotes.map((n, i) => (
                    <li key={i} className="border border-espresso/15 px-3 py-1.5 text-sm text-espresso/80">{n}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Future ecommerce: price, pack-size selector and add-to-cart slot in here. */}
            <div data-reveal="up" className="mt-12 flex flex-col gap-3 sm:flex-row">
              <Button to={t.enquireCta.to}>{t.enquireCta.label}</Button>
              <Button to="/our-coffee" variant="outline-dark" icon={false}>{t.backCta}</Button>
            </div>
          </div>
        </article>

        {related.length > 0 && (
          <section aria-labelledby="related-title" className="border-t border-espresso/10 bg-cream-deep py-20 md:py-28">
            <div className="container-editorial">
              <SplitWords as="h2" id="related-title" data-reveal="up" parts={t.relatedHeading} className="display-md mb-14 text-espresso" accentClassName="italic-accent text-coffee-brown" />
              <div data-reveal="stagger" className="grid gap-14 md:grid-cols-3 md:gap-8">
                {related.map((p, i) => <ProductCard key={p.id || p.slug} product={p} index={i} />)}
              </div>
            </div>
          </section>
        )}
      </div>
    </>
  );
}
