import { useMemo, useRef, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'motion/react';
import Seo from '../components/ui/Seo.jsx';
import PageHero from '../components/sections/PageHero.jsx';
import GalleryItem from '../components/gallery/GalleryItem.jsx';
import Lightbox from '../components/gallery/Lightbox.jsx';
import FinalCta from '../components/sections/FinalCta.jsx';
import useApiResource from '../hooks/useApiResource.js';
import useReveal from '../animations/useReveal.js';
import { getGallery } from '../services/contentService.js';
import { fallbackGallery, galleryCategories } from '../data/fallbackContent.js';
import { ease } from '../animations/variants.js';
import cn from '../utils/cn.js';

export default function Gallery() {
  const ref = useRef(null);
  const [category, setCategory] = useState('all');
  const [open, setOpen] = useState(null);
  const { data, loading } = useApiResource((config) => getGallery(undefined, config), fallbackGallery);
  useReveal(ref, [loading]);

  const items = useMemo(() => (category === 'all' ? data : data.filter((i) => i.category === category)), [data, category]);
  const counts = useMemo(() => data.reduce((acc, i) => ({ ...acc, [i.category]: (acc[i.category] || 0) + 1 }), {}), [data]);

  return (
    <>
      <Seo title="Gallery" description="A visual journey through coffee: beans, brewing, craft and the upcoming Cafe Milano Coffee Experience Center." />
      <PageHero
        variant="plain"
        eyebrow="Gallery"
        title={['The Art', { text: 'of Coffee.', accent: true }]}
        description="Beans, brewing, craft and the spaces where coffee is shared. Experience Center images are conceptual."
      />

      <section ref={ref} aria-label="Gallery" className="bg-cream pb-24 md:pb-36">
        <div className="container-editorial">
          <div data-reveal="up" className="sticky top-20 z-20 -mx-5 mb-12 bg-cream/95 px-5 py-4 backdrop-blur-md sm:-mx-8 sm:px-8 lg:top-24 lg:mx-0 lg:px-0">
            <div role="tablist" aria-label="Filter by category" className="no-scrollbar flex gap-2 overflow-x-auto">
              {galleryCategories.map((c) => {
                const active = category === c.value;
                const count = c.value === 'all' ? data.length : counts[c.value] || 0;
                return (
                  <button
                    key={c.value}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(c.value)}
                    className={cn(
                      'relative inline-flex min-h-11 shrink-0 items-center gap-2 px-4 font-ui text-[0.72rem] font-semibold uppercase tracking-[0.16em] transition-colors duration-300',
                      active ? 'text-cream' : 'text-espresso/70 hover:text-espresso'
                    )}
                  >
                    {active && <motion.span layoutId="gallery-tab" className="absolute inset-0 -z-10 bg-espresso" transition={{ duration: 0.5, ease }} />}
                    {c.label}
                    <span className={cn('text-[0.65rem]', active ? 'text-sand' : 'text-muted')}>{count}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <LayoutGroup>
            <motion.div layout className="columns-1 gap-5 sm:columns-2 md:gap-6 lg:columns-3">
              <AnimatePresence mode="popLayout">
                {items.map((item) => (
                  <motion.div
                    key={item.id || item.image}
                    layout
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0, transition: { duration: 0.7, ease } }}
                    exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.3 } }}
                  >
                    <GalleryItem item={item} onOpen={() => setOpen(items.indexOf(item))} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </LayoutGroup>
          {items.length === 0 && <p className="py-20 text-center text-muted-strong">No images in this category yet.</p>}
        </div>
      </section>

      <Lightbox items={items} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
      <FinalCta />
    </>
  );
}
