import { useRef } from 'react';
import { gsap, MOTION_OK } from '../../../animations/gsap.js';
import useGsap from '../../../animations/useGsap.js';
import useReveal from '../../../animations/useReveal.js';
import useApiResource from '../../../hooks/useApiResource.js';
import { getProducts } from '../../../services/contentService.js';
import { fallbackProducts } from '../../../data/fallbackContent.js';
import { useContent } from '../../../content/ContentContext.jsx';
import SectionHeading from '../../ui/SectionHeading.jsx';
import Button from '../../ui/Button.jsx';
import SwipeRow from '../../ui/SwipeRow.jsx';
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
  // From tablet up the coffees rise into place at different speeds.
  useGsap(
    ref,
    (root) => {
      root.querySelectorAll('[data-rise]').forEach((el, i) => {
        gsap.fromTo(el, { y: 90 + i * 90 }, { y: 0, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'top 35%', scrub: 0.6 } });
      });
    },
    [loading],
    `${MOTION_OK} and (min-width: 768px)`
  );
  const { coffee } = useContent().home;
  const featured = products.slice(0, 3);

  return (
    <section ref={ref} aria-labelledby="collection-title" className="grain relative overflow-hidden bg-espresso py-16 text-cream md:py-28">
      <div aria-hidden="true" className="absolute -right-40 top-1/3 h-[38rem] w-[38rem] rounded-full bg-milano-red/10 blur-3xl" />

      <div className="container-editorial relative">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <SectionHeading id="collection-title" eyebrow={coffee.eyebrow} title={coffee.title} dark className="lg:col-span-7" titleClassName="max-w-[14ch]" />
          <div className="lg:col-span-4 lg:col-start-9">
            <p data-reveal="up" className="body-copy text-cream/70">{coffee.description}</p>
            <div data-reveal="up" className="mt-8 flex flex-wrap gap-3">
              <Button to={coffee.cta.to}>{coffee.cta.label}</Button>
              <Button to={coffee.finderCta.to} variant="outline-light">{coffee.finderCta.label}</Button>
            </div>
          </div>
        </div>

        <div className="mt-12 md:mt-20">
          <SwipeRow label="Featured coffees" dark className="md:grid-cols-3 md:gap-8 lg:gap-12" itemClassName={(i) => cn(i === 1 && 'md:mt-20', i === 2 && 'md:mt-10')}>
            {featured.map((product, i) => (
              <div key={product.id || product.slug} data-rise>
                <Tilt>
                  <ProductCard product={product} index={i} dark />
                </Tilt>
              </div>
            ))}
          </SwipeRow>
        </div>
      </div>
    </section>
  );
}
