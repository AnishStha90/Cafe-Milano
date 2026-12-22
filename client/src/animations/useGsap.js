import { useLayoutEffect } from 'react';
import { gsap, MOTION_OK, scheduleRefresh } from './gsap.js';
import { isPreview } from '../content/preview.js';

/**
 * Runs GSAP code scoped to `scopeRef` inside gsap.matchMedia(), only when the visitor has not asked
 * for reduced motion. Pass `media` (e.g. PINNED_OK) to limit it further; it is undone and redone as
 * screens change. `setup` may return a function for its own cleanup, such as removing listeners.
 * Everything created inside is reverted automatically on unmount / dependency change.
 *
 * House rule: animate only transform and opacity.
 *
 * Animations are decoration: if anything in `setup` throws, the animations are reverted so the
 * content is left fully visible, and the error is logged instead of crashing the page.
 */
export default function useGsap(scopeRef, setup, deps = [], media = MOTION_OK) {
  useLayoutEffect(() => {
    if (!scopeRef.current || isPreview) return undefined;
    const mm = gsap.matchMedia();
    mm.add(
      media,
      (context) => {
        try {
          const cleanup = setup(scopeRef.current, context);
          scheduleRefresh();
          return typeof cleanup === 'function' ? cleanup : undefined;
        } catch (error) {
          // Once this function has finished, and before the browser paints.
          queueMicrotask(() => context.revert());
          console.warn('[animations] skipped after an error; content is shown without animation.', error);
          return undefined;
        }
      },
      scopeRef
    );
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
