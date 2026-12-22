import { createContext, useContext, useEffect, useState } from 'react';
import Lenis from 'lenis';
import { gsap, MOTION_OK, ScrollTrigger } from './gsap.js';
import { isPreview } from '../content/preview.js';

const LenisContext = createContext(null);
export const useLenis = () => useContext(LenisContext);

/** Holds the page still while a full-screen dialog is open. */
export function useScrollLock(locked) {
  const lenis = useLenis();
  useEffect(() => {
    if (!locked) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    lenis?.stop();
    return () => {
      document.body.style.overflow = previous;
      lenis?.start();
    };
  }, [locked, lenis]);
}

/**
 * Lenis smooth scrolling driven by GSAP's ticker, so Lenis, ScrollTrigger and every tween update in
 * the same frame. Touch devices and reduced-motion visitors keep native scrolling; matchMedia
 * switches Lenis on and off if that setting changes while the page is open.
 */
export default function SmoothScroll({ children }) {
  const [lenis, setLenis] = useState(null);

  useEffect(() => {
    if (isPreview) return undefined;
    const mm = gsap.matchMedia();
    mm.add(`${MOTION_OK} and (pointer: fine)`, () => {
      const instance = new Lenis({ duration: 1.1, smoothWheel: true, autoRaf: false, anchors: { offset: -90 } });
      const raf = (time) => instance.raf(time * 1000); // GSAP counts in seconds, Lenis in milliseconds
      const unsubscribe = instance.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0); // otherwise scroll and tweens drift apart after a slow frame
      setLenis(instance);

      return () => {
        unsubscribe?.();
        gsap.ticker.remove(raf);
        gsap.ticker.lagSmoothing(500, 33); // GSAP's default
        instance.destroy();
        setLenis(null);
      };
    });
    return () => mm.revert();
  }, []);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
