import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
gsap.defaults({ ease: 'expo.out', duration: 1.1 });
ScrollTrigger.config({ ignoreMobileResize: true });

export const MOTION_OK = '(prefers-reduced-motion: no-preference)';
/** A mouse or trackpad, for effects that follow the pointer. */
export const POINTER_OK = `${MOTION_OK} and (hover: hover) and (pointer: fine)`;
/** Screens with room for scenes that hold in place while you scroll. Phones scroll normally. */
export const PINNED_OK = `${MOTION_OK} and (min-width: 1024px) and (min-height: 600px)`;

let refreshTimer;
/** Re-measures every scroll position once new animations or content have settled. */
export function scheduleRefresh() {
  clearTimeout(refreshTimer);
  refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 120);
}

export { gsap, ScrollTrigger };
