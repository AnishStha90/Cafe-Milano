import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ScrollTrigger } from '../animations/gsap.js';
import { useLenis } from '../animations/SmoothScroll.jsx';

/** Scrolls to top (or to #hash) on navigation and refreshes ScrollTrigger once the page settles. */
export default function ScrollManager() {
  const { pathname, hash } = useLocation();
  const lenis = useLenis();

  useEffect(() => {
    let attempts = 0;
    let timer;
    const go = () => {
      if (hash) {
        const el = document.getElementById(decodeURIComponent(hash.slice(1)));
        if (el) {
          if (lenis) lenis.scrollTo(el, { offset: -90, duration: 1.2 });
          else el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
        if (attempts++ < 20) timer = setTimeout(go, 100); // lazy pages may still be mounting
        return;
      }
      if (lenis) lenis.scrollTo(0, { immediate: true });
      else window.scrollTo(0, 0);
    };
    go();
    const refresh = setTimeout(() => ScrollTrigger.refresh(), 600);
    return () => {
      clearTimeout(timer);
      clearTimeout(refresh);
    };
  }, [pathname, hash, lenis]);

  useEffect(() => {
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);
    return () => window.removeEventListener('load', onLoad);
  }, []);

  return null;
}
