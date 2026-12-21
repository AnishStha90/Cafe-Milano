import { useRef } from 'react';
import { gsap } from '../../../animations/gsap.js';
import useGsap from '../../../animations/useGsap.js';
import useReveal from '../../../animations/useReveal.js';
import useApiResource from '../../../hooks/useApiResource.js';
import { getProducts } from '../../../services/contentService.js';
import { fallbackProducts } from '../../../data/fallbackContent.js';
import { useContent } from '../../../content/ContentContext.jsx';
import SectionHeading from '../../ui/SectionHeading.jsx';
import Button from '../../ui/Button.jsx';
import Tilt from '../../ui/Tilt.jsx';
import ProductCard from '../../coffee/ProductCard.jsx';
import cn from '../../../utils/cn.js';

export default function CoffeeCollection() {
  const ref = useRef(null);
  const { data: products, loading } = useApiResource(
    (config) => getProducts({ featured: true }, config),
    fallbackProducts.filter((p) => p.featured)
  );
  useReveal(ref, [loading]);
  useGsap(ref, () => {
    gsap.fromTo('[data-coll-word]', { xPercent: 10 }, { xPercent: -25, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  const { coffee } = useContent().home;
  const featured = products.slice(0, 3);

  return (
    <section ref={ref} aria-labelledby="collection-title" className="grain relative overflow-hidden bg-espresso pb-20 pt-24 text-cream md:pb-28 md:pt-32 lg:pt-40">
      <p data-coll-word aria-hidden="true" className="pointer-events-none absolute left-0 top-10 select-none whitespace-nowrap font-display text-[24vw] font-medium leading-none tracking-[-0.04em] text-transparent [-webkit-text-stroke:1px_rgb(216_197_169/0.14)] lg:top-4">
        {coffee.backgroundWord}
      </p>
      <div aria-hidden="true" className="absolute -right-40 top-1/3 h-[38rem] w-[38rem] rounded-full bg-milano-red/10 blur-3xl" />

      <div className="container-editorial relative">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <SectionHeading id="collection-title" eyebrow={coffee.eyebrow} title={coffee.title} dark className="lg:col-span-7" titleClassName="max-w-[14ch]" />
          <div className="lg:col-span-4 lg:col-start-9">
            <p data-reveal="up" className="body-copy text-cream/70">{coffee.description}</p>
            <div data-reveal="up" className="mt-8">
              <Button to={coffee.cta.to}>{coffee.cta.label}</Button>
            </div>
          </div>
        </div>

        <div data-reveal="stagger" className="mt-16 grid gap-16 md:mt-24 md:grid-cols-3 md:gap-8 lg:gap-12">
          {featured.map((product, i) => (
            <Tilt key={product.id || product.slug} className={cn(i === 1 && 'md:mt-28', i === 2 && 'md:mt-12')}>
              <ProductCard product={product} index={i} dark />
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  );
}
