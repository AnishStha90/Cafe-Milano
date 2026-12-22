import { useRef } from 'react';
import Seo from '../components/ui/Seo.jsx';
import PageHero from '../components/sections/PageHero.jsx';
import FinalCta from '../components/sections/FinalCta.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import CoffeeExplorer from '../components/coffee/CoffeeExplorer.jsx';
import CoffeeFinder from '../components/coffee/CoffeeFinder.jsx';
import PlaceholderBadge from '../components/ui/PlaceholderBadge.jsx';
import useReveal from '../animations/useReveal.js';
import useApiResource from '../hooks/useApiResource.js';
import { getProducts } from '../services/contentService.js';
import { fallbackProducts } from '../data/fallbackContent.js';
import { useContent } from '../content/ContentContext.jsx';
import { imageProps } from '../content/utils.js';


export default function OurCoffee() {
  const ref = useRef(null);
  const { data: products, loading } = useApiResource((config) => getProducts(undefined, config), fallbackProducts);
  useReveal(ref, [loading]);
  const { ourCoffee: page } = useContent();
  const hasPlaceholders = products.some((p) => p.isPlaceholder);

  return (
    <>
      <Seo title={page.seoTitle} description={page.seoDescription} />
      <PageHero
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        description={page.hero.description}
        image={imageProps(page.hero.image)}
      />

      <div ref={ref}>
        <section aria-labelledby="coffee-intro-title" className="bg-cream pt-16 md:pt-24">
          <div className="container-editorial grid gap-12 lg:grid-cols-12">
            <SectionHeading
              id="coffee-intro-title"
              eyebrow={page.approach.eyebrow}
              title={page.approach.title}
              size="display-md"
              className="lg:col-span-6"
            />
            <ul data-reveal="stagger" className="grid gap-8 sm:grid-cols-3 lg:col-span-6">
              {page.approach.pillars.map((p, i) => (
                <li key={i} className="border-t border-espresso/12 pt-5">
                  <h3 className="font-display text-xl text-espresso">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-strong">{p.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="collection" aria-labelledby="collection-list-title" className="scroll-mt-24 bg-cream py-16 md:py-24">
          <div className="container-editorial">
            <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <h2 id="collection-list-title" data-reveal="up" className="display-sm text-espresso">
                {page.collectionHeading} <span className="italic-accent text-coffee-brown">({products.length})</span>
              </h2>
              {hasPlaceholders && (
                <p data-reveal="up" className="flex max-w-md items-start gap-3 text-sm text-muted-strong">
                  <PlaceholderBadge className="shrink-0">Sample</PlaceholderBadge>
                  {page.sampleNote}
                </p>
              )}
            </div>
            <CoffeeExplorer products={products} noMatches={page.noMatches} />
          </div>
        </section>

        <CoffeeFinder products={products} content={page.finder} />
      </div>

      <FinalCta content={page.finalCta} />
    </>
  );
}
