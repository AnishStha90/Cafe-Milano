import { gsap } from './gsap.js';
import useGsap from './useGsap.js';

/**
 * Declarative scroll animations for a section. Mark elements with data attributes:
 *   data-reveal="up"       fade + rise
 *   data-reveal="words"    word-by-word mask reveal (use <SplitWords>)
 *   data-reveal="photo"    photo rises and fades in while it settles from a slight zoom
 *   data-reveal="stagger"  children fade + rise in sequence
 *   data-reveal="features" the same for feature cards, with [data-feature-icon] popping in after
 *   data-reveal="line"     horizontal rule draws in
 *   data-reveal="fill"     words light up as you scroll through them (use <FillText>)
 *   data-parallax="0.12"   subtle vertical parallax (fraction of element height)
 *   data-delay="0.2"       optional delay (seconds)
 * Only transform and opacity are animated.
 * Content stays fully visible when reduced motion is requested or JS animation is unavailable.
 */
export default function useReveal(scopeRef, deps = []) {
  useGsap(
    scopeRef,
    (root) => {
      const q = (sel) => Array.from(root.querySelectorAll(sel));
      // Plays once and never reverses. (Not `once: true`: those triggers kill themselves while other
      // triggers are still being set up, which crashed GSAP on some mobile layouts.)
      const trigger = (el, start = 'top 98%') => ({ trigger: el, start, toggleActions: 'play none none none' });
      const delay = (el) => Number(el.dataset.delay || 0);

      q('[data-reveal="up"]').forEach((el) => {
        gsap.from(el, { y: 24, opacity: 0, duration: 0.7, delay: delay(el), scrollTrigger: trigger(el) });
      });

      q('[data-reveal="words"]').forEach((el) => {
        gsap.from(el.querySelectorAll('.word-inner'), {
          yPercent: 115,
          rotate: 2,
          duration: 0.8,
          stagger: 0.035,
          delay: delay(el),
          scrollTrigger: trigger(el),
        });
      });

      q('[data-reveal="photo"]').forEach((el) => {
        const media = el.querySelector('img');
        const tl = gsap.timeline({ scrollTrigger: trigger(el), delay: delay(el) });
        tl.from(el, { y: 60, opacity: 0, duration: 0.9 });
        if (media) tl.from(media, { scale: 1.2, duration: 1.4 }, 0);
      });

      q('[data-reveal="stagger"]').forEach((el) => {
        gsap.from(el.children, { y: 32, opacity: 0, duration: 0.8, stagger: 0.09, delay: delay(el), scrollTrigger: trigger(el, 'top 90%') });
      });

      q('[data-reveal="features"]').forEach((el) => {
        const tl = gsap.timeline({ scrollTrigger: trigger(el, 'top 82%') });
        tl.from(el.children, { y: 60, opacity: 0, duration: 0.9, stagger: 0.14 });
        const icons = el.querySelectorAll('[data-feature-icon]');
        if (icons.length) tl.from(icons, { scale: 0, rotate: -45, duration: 0.8, ease: 'back.out(1.8)', stagger: 0.14 }, 0.25);
      });

      q('[data-reveal="line"]').forEach((el) => {
        gsap.from(el, { scaleX: 0, transformOrigin: 'left center', duration: 1.6, ease: 'expo.inOut', scrollTrigger: trigger(el) });
      });

      q('[data-reveal="fill"]').forEach((el) => {
        gsap.fromTo(
          el.querySelectorAll('[data-word]'),
          { opacity: 0.2 },
          { opacity: 1, ease: 'none', stagger: 0.4, scrollTrigger: { trigger: el, start: 'top 88%', end: 'bottom 55%', scrub: 0.4 } }
        );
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
