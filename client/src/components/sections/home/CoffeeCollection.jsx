import { useRef } from 'react';
import useReveal from '../../../animations/useReveal.js';
import useApiResource from '../../../hooks/useApiResource.js';
import { getProducts } from '../../../services/contentService.js';
import { fallbackProducts } from '../../../data/fallbackContent.js';
import { home } from '../../../data/content.js';
import SectionHeading from '../../ui/SectionHeading.jsx';
import { TextLink } from '../../ui/Button.jsx';
import ProductCard from '../../coffee/ProductCard.jsx';
import cn from '../../../utils/cn.js';

export default function CoffeeCollection() {
  const ref = useRef(null);
  const { data: products, loading } = useApiResource(
    (config) => getProducts({ featured: true }, config),
    fallbackProducts.filter((p) => p.featured)
  );
  useReveal(ref, [loading]);
  const { coffee } = home;
  const featured = products.slice(0, 3);

  return (
    <section ref={ref} aria-labelledby="collection-title" className="section-pad relative bg-cream-deep">
      <div className="container-editorial">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <SectionHeading id="collection-title" eyebrow={coffee.eyebrow} title={coffee.title} className="lg:col-span-7" titleClassName="max-w-[14ch]" />
          <div className="lg:col-span-4 lg:col-start-9">
            <p data-reveal="up" className="body-copy text-muted-strong">{coffee.description}</p>
            <div data-reveal="up" className="mt-8">
              <TextLink to={coffee.cta.to}>{coffee.cta.label}</TextLink>
            </div>
          </div>
        </div>

        <div data-reveal="stagger" className="mt-16 grid gap-14 md:mt-24 md:grid-cols-3 md:gap-8 lg:gap-12">
          {featured.map((product, i) => (
            <ProductCard key={product.id || product.slug} product={product} index={i} className={cn(i === 1 && 'md:mt-24', i === 2 && 'md:mt-10')} />
          ))}
        </div>
      </div>
    </section>
  );
}
