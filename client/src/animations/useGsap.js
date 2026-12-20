import { useLayoutEffect } from 'react';
import { gsap, MOTION_OK } from './gsap.js';

/**
 * Runs GSAP code scoped to `scopeRef`, only when the user has not asked for reduced motion.
 * Everything created inside is reverted automatically on unmount / dependency change.
 */
export default function useGsap(scopeRef, setup, deps = []) {
  useLayoutEffect(() => {
    if (!scopeRef.current) return undefined;
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const ctx = gsap.context(() => setup(scopeRef.current), scopeRef);
      return () => ctx.revert();
    });
    return () => mm.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
