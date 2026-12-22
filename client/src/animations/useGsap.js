import { useLayoutEffect } from 'react';
import { gsap, MOTION_OK, scheduleRefresh } from './gsap.js';
import { isPreview } from '../content/preview.js';

/**
 * Runs GSAP code scoped to `scopeRef`, only when the user has not asked for reduced motion.
 * Pass `media` (e.g. PINNED_OK) to limit it to some screens; it is undone and redone as they change.
 * Everything created inside is reverted automatically on unmount / dependency change.
 *
 * Animations are decoration: if anything in `setup` throws, the animations are reverted so the
 * content is left fully visible, and the error is logged instead of crashing the page.
 */
export default function useGsap(scopeRef, setup, deps = [], media = MOTION_OK) {
  useLayoutEffect(() => {
    if (!scopeRef.current || isPreview) return undefined;
    const mm = gsap.matchMedia();
    mm.add(media, () => {
      const ctx = gsap.context(() => {}, scopeRef);
      try {
        ctx.add(() => setup(scopeRef.current));
      } catch (error) {
        ctx.revert();
        console.warn('[animations] skipped after an error; content is shown without animation.', error);
        return undefined;
      }
      scheduleRefresh();
      return () => ctx.revert();
    });
    return () => {
      try {
        mm.revert();
      } catch (error) {
        console.warn('[animations] cleanup error', error);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
