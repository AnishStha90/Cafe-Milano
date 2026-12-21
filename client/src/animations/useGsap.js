import { useLayoutEffect } from 'react';
import { gsap, MOTION_OK } from './gsap.js';

/**
 * Runs GSAP code scoped to `scopeRef`, only when the user has not asked for reduced motion.
 * Everything created inside is reverted automatically on unmount / dependency change.
 *
 * Animations are decoration: if anything in `setup` throws, the animations are reverted so the
 * content is left fully visible, and the error is logged instead of crashing the page.
 */
export default function useGsap(scopeRef, setup, deps = []) {
  useLayoutEffect(() => {
    if (!scopeRef.current) return undefined;
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const ctx = gsap.context(() => {}, scopeRef);
      try {
        ctx.add(() => setup(scopeRef.current));
      } catch (error) {
        ctx.revert();
        console.warn('[animations] skipped after an error; content is shown without animation.', error);
        return undefined;
      }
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
