import { createContext, useContext, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from './gsap.js';
import useReducedMotion from '../hooks/useReducedMotion.js';

const LenisContext = createContext(null);
export const useLenis = () => useContext(LenisContext);

/**
 * Lenis smooth scrolling synced with GSAP ScrollTrigger.
 * Native scrolling is kept for reduced-motion users and touch devices (no scroll hijacking).
 */
export default function SmoothScroll({ children }) {
  const reduced = useReducedMotion();
  const [lenis, setLenis] = useState(null);
  const rafRef = useRef(null);

  useEffect(() => {
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    if (reduced || coarse) return undefined;

    const instance = new Lenis({ duration: 1.1, smoothWheel: true, wheelMultiplier: 1, touchMultiplier: 1 });
    instance.on('scroll', ScrollTrigger.update);
    rafRef.current = (time) => instance.raf(time * 1000);
    gsap.ticker.add(rafRef.current);
    gsap.ticker.lagSmoothing(0);
    setLenis(instance);

    return () => {
      gsap.ticker.remove(rafRef.current);
      instance.destroy();
      setLenis(null);
    };
  }, [reduced]);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
