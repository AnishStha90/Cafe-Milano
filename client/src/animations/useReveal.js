import { gsap } from './gsap.js';
import useGsap from './useGsap.js';

/**
 * Declarative scroll animations for a section. Mark elements with data attributes:
 *   data-reveal="up"       fade + rise
 *   data-reveal="words"    word-by-word mask reveal (use <SplitWords>)
 *   data-reveal="mask"     image clip-path reveal with gentle scale settle
 *   data-reveal="stagger"  children fade + rise in sequence
 *   data-reveal="line"     horizontal rule draws in
 *   data-parallax="0.12"   subtle vertical parallax (fraction of element height)
 *   data-delay="0.2"       optional delay (seconds)
 * Content stays fully visible when reduced motion is requested or JS animation is unavailable.
 */
export default function useReveal(scopeRef, deps = []) {
  useGsap(
    scopeRef,
    (root) => {
      const q = (sel) => Array.from(root.querySelectorAll(sel));
      // Plays once and never reverses. (Not `once: true`: those triggers kill themselves while other
      // triggers are still being set up, which crashed GSAP on some mobile layouts.)
      const trigger = (el, start = 'top 86%') => ({ trigger: el, start, toggleActions: 'play none none none' });
      const delay = (el) => Number(el.dataset.delay || 0);

      q('[data-reveal="up"]').forEach((el) => {
        gsap.from(el, { y: 44, opacity: 0, duration: 1.2, delay: delay(el), scrollTrigger: trigger(el) });
      });

      q('[data-reveal="words"]').forEach((el) => {
        gsap.from(el.querySelectorAll('.word-inner'), {
          yPercent: 115,
          rotate: 2,
          duration: 1.15,
          stagger: 0.055,
          delay: delay(el),
          scrollTrigger: trigger(el, 'top 88%'),
        });
      });

      q('[data-reveal="mask"]').forEach((el) => {
        const media = el.querySelector('img');
        const tl = gsap.timeline({ scrollTrigger: trigger(el, 'top 82%'), delay: delay(el) });
        tl.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'expo.inOut' });
        if (media) tl.from(media, { scale: 1.25, duration: 2, ease: 'expo.out' }, '<0.15');
      });

      q('[data-reveal="stagger"]').forEach((el) => {
        gsap.from(el.children, { y: 36, opacity: 0, duration: 1, stagger: 0.1, delay: delay(el), scrollTrigger: trigger(el) });
      });

      q('[data-reveal="line"]').forEach((el) => {
        gsap.from(el, { scaleX: 0, transformOrigin: 'left center', duration: 1.6, ease: 'expo.inOut', scrollTrigger: trigger(el, 'top 92%') });
      });

      q('[data-parallax]').forEach((el) => {
        const amount = Number(el.dataset.parallax) || 0.1;
        gsap.fromTo(
          el,
          { yPercent: -amount * 100 },
          { yPercent: amount * 100, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }
        );
      });
    },
    deps
  );
}
