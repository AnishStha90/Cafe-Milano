import { useEffect, useRef, useState } from 'react';
import { gsap, MOTION_OK } from './gsap.js';
import { officialLogo } from '../config/site.js';
import { useContent } from '../content/ContentContext.jsx';
import { isPreview } from '../content/preview.js';
import { resolveMediaUrl } from '../utils/format.js';

const KEY = 'cm-intro-seen';
const DURATION = 1.5; // seconds the curtain stays before lifting

/** True when the intro curtain plays on this page load (first visit of the session, motion allowed). */
function shouldPlay() {
  if (typeof window === 'undefined' || isPreview) return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  try {
    return !sessionStorage.getItem(KEY);
  } catch {
    return false;
  }
}

const plays = shouldPlay();

/** Seconds the hero should wait so its entrance starts as the curtain lifts. */
export const introDelay = () => (plays && !window.__cmIntroDone ? DURATION - 0.2 : 0);

/**
 * Brief brand curtain on the first visit: the logo settles in, a red line fills, and the
 * curtain lifts to reveal the hero. Under 2 s, skipped on reduced motion and on later page views.
 */
export default function IntroLoader() {
  const { general } = useContent();
  const logoSrc = general.logo?.src ? resolveMediaUrl(general.logo.src) : officialLogo.src;
  const ref = useRef(null);
  const [done, setDone] = useState(!plays);

  useEffect(() => {
    if (done || !ref.current) return undefined;
    try { sessionStorage.setItem(KEY, '1'); } catch { /* private mode */ }
    const el = ref.current;
    const finish = () => {
      window.__cmIntroDone = true;
      setDone(true);
    };
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap
        .timeline({ onComplete: finish })
        .from(el.querySelector('[data-logo]'), { y: 30, opacity: 0, scale: 0.92, duration: 0.8, ease: 'expo.out' })
        .from(el.querySelector('[data-bar]'), { scaleX: 0, duration: DURATION - 0.5, ease: 'power2.inOut' }, 0.1)
        .to(el.querySelector('[data-inner]'), { y: -40, opacity: 0, duration: 0.5, ease: 'power3.in' }, DURATION - 0.3)
        .to(el, { yPercent: -100, duration: 0.9, ease: 'expo.inOut' }, DURATION - 0.2);
    });
    // Reduced motion switched on part-way through: drop the curtain at once.
    mm.add('(prefers-reduced-motion: reduce)', finish);
    return () => mm.revert();
  }, [done]);

  if (done) return null;
  return (
    <div ref={ref} aria-hidden="true" className="fixed inset-0 z-[100] grid place-items-center bg-espresso">
      <div data-inner className="flex w-[min(70vw,340px)] flex-col items-center gap-8">
        <div data-logo className="w-full">
          <img src={logoSrc} alt="" width={officialLogo.width} height={officialLogo.height} className="h-auto w-full object-contain" />
        </div>
        <span className="block h-px w-full overflow-hidden bg-cream/15">
          <span data-bar className="block h-full w-full origin-left bg-milano-red" />
        </span>
      </div>
      <span className="absolute inset-x-0 bottom-0 h-1 bg-coffee-green" />
    </div>
  );
}
