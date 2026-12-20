import { useCallback, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import Img from '../ui/Img.jsx';
import { ease } from '../../animations/variants.js';
import { titleCase } from '../../utils/format.js';

export default function Lightbox({ items, index, onClose, onIndex }) {
  const item = index !== null ? items[index] : null;
  const closeRef = useRef(null);
  const touch = useRef(null);

  const go = useCallback((dir) => onIndex((index + dir + items.length) % items.length), [index, items.length, onIndex]);

  useEffect(() => {
    if (index === null) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener('keydown', onKey);
    };
  }, [index, go, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          className="fixed inset-0 z-[80] flex flex-col bg-espresso/97 text-cream"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.4 } }}
          exit={{ opacity: 0, transition: { duration: 0.3 } }}
          onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touch.current === null) return;
            const dx = e.changedTouches[0].clientX - touch.current;
            if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
            touch.current = null;
          }}
        >
          <div className="container-editorial flex h-20 shrink-0 items-center justify-between">
            <p className="font-ui text-xs tracking-[0.2em] text-sand">
              {String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
            </p>
            <button ref={closeRef} type="button" onClick={onClose} aria-label="Close" className="grid h-11 w-11 place-items-center hover:text-white">
              <X aria-hidden="true" className="h-6 w-6" />
            </button>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20">
            <AnimatePresence mode="wait">
              <motion.div
                key={item.id || item.image}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1, transition: { duration: 0.6, ease } }}
                exit={{ opacity: 0, transition: { duration: 0.2 } }}
                className="flex h-full max-h-full w-full items-center justify-center"
              >
                <Img src={item.image} alt={item.alt} priority className="max-h-[75vh] w-auto max-w-full object-contain" />
              </motion.div>
            </AnimatePresence>
            <button type="button" onClick={() => go(-1)} aria-label="Previous image" className="absolute left-2 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center border border-cream/20 hover:border-cream sm:grid">
              <ChevronLeft aria-hidden="true" />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next image" className="absolute right-2 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center border border-cream/20 hover:border-cream sm:grid">
              <ChevronRight aria-hidden="true" />
            </button>
          </div>
          <div className="container-editorial flex shrink-0 items-end justify-between gap-6 py-6">
            <div>
              <p className="eyebrow text-[0.6rem] text-sand">{titleCase(item.category)}{item.isConceptual ? ' · Conceptual visual' : ''}</p>
              <p className="mt-1 font-display text-xl">{item.title}</p>
            </div>
            <div className="flex gap-2 sm:hidden">
              <button type="button" onClick={() => go(-1)} aria-label="Previous image" className="grid h-11 w-11 place-items-center border border-cream/20"><ChevronLeft aria-hidden="true" /></button>
              <button type="button" onClick={() => go(1)} aria-label="Next image" className="grid h-11 w-11 place-items-center border border-cream/20"><ChevronRight aria-hidden="true" /></button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
