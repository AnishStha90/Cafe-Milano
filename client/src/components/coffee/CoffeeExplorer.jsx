import { useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ScrollTrigger } from '../../animations/gsap.js';
import useReducedMotion from '../../hooks/useReducedMotion.js';
import { filterGroups, filterProducts } from '../../utils/coffee.js';
import ChoiceButton from '../ui/ChoiceButton.jsx';
import ProductCard from './ProductCard.jsx';

const EASE = [0.22, 1, 0.36, 1];

/** Filterable product grid. Filters live in the address bar, so a filtered view can be shared. */
export default function CoffeeExplorer({ products, noMatches }) {
  const [params, setParams] = useSearchParams();
  const reduced = useReducedMotion();
  const gridRef = useRef(null);
  const groups = filterGroups(products);

  // Ignore anything in the address bar that is not one of the current options.
  const selected = Object.fromEntries(
    groups.map((g) => [g.key, g.options.some((o) => o.value === params.get(g.key)) ? params.get(g.key) : ''])
  );
  const visible = filterProducts(products, selected);
  const filtering = Object.values(selected).some(Boolean);

  const update = (changes) =>
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        Object.entries(changes).forEach(([key, value]) => (value ? next.set(key, value) : next.delete(key)));
        return next;
      },
      { replace: true, preventScrollReset: true }
    );
  const clear = () => update(Object.fromEntries(groups.map((g) => [g.key, ''])));

  // The grid changes height as coffees come and go; keep scroll animations further down in step.
  useEffect(() => {
    const observer = new ResizeObserver(() => ScrollTrigger.refresh());
    observer.observe(gridRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {groups.length > 0 && (
        <div className="mb-12 space-y-5 border-y border-espresso/12 py-6">
          {groups.map((group) => (
            <div key={group.key} role="group" aria-label={`Filter by ${group.label.toLowerCase()}`} className="gap-6 md:flex md:items-center">
              <p className="mb-2 w-20 shrink-0 text-sm font-semibold text-espresso md:mb-0">{group.label}</p>
              <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 py-1 sm:mx-0 sm:flex-wrap sm:px-0">
                <ChoiceButton active={!selected[group.key]} onClick={() => update({ [group.key]: '' })}>All</ChoiceButton>
                {group.options.map((o) => (
                  <ChoiceButton
                    key={o.value}
                    active={selected[group.key] === o.value}
                    onClick={() => update({ [group.key]: selected[group.key] === o.value ? '' : o.value })}
                  >
                    {o.label}
                  </ChoiceButton>
                ))}
              </div>
            </div>
          ))}
          <div className="flex min-h-11 items-center gap-6 text-sm text-muted-strong">
            <p role="status">Showing {visible.length} of {products.length} coffees</p>
            {filtering && (
              <button type="button" onClick={clear} className="min-h-11 text-espresso underline underline-offset-4 hover:text-milano-red-deep">Clear filters</button>
            )}
          </div>
        </div>
      )}

      <ul ref={gridRef} className="relative grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <AnimatePresence initial={false} mode="popLayout">
          {visible.map((product) => (
            <motion.li
              key={product.id || product.slug}
              id={product.slug}
              layout={!reduced}
              initial={reduced ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduced ? undefined : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="scroll-mt-28"
            >
              <ProductCard product={product} index={products.indexOf(product)} detailed sizes="(min-width: 1280px) 22vw, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw" />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      {visible.length === 0 && <p className="py-16 text-center text-muted-strong">{noMatches}</p>}
    </>
  );
}
