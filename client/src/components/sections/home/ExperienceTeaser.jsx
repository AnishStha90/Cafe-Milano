import { useRef } from 'react';
import { gsap } from '../../../animations/gsap.js';
import useGsap from '../../../animations/useGsap.js';
import useReveal from '../../../animations/useReveal.js';
import SectionHeading from '../../ui/SectionHeading.jsx';
import Button from '../../ui/Button.jsx';
import Img from '../../ui/Img.jsx';
import { useContent } from '../../../content/ContentContext.jsx';
import { imageProps } from '../../../content/utils.js';

/**
 * The Experience Center announcement — the homepage's signature moment.
 * The image opens from a framed window to full width as you scroll, while a large
 * "Coming Soon" wordmark drifts across (scroll-linked, never autoplaying).
 */
export default function ExperienceTeaser() {
  const ref = useRef(null);
  useReveal(ref);
  const { experience } = useContent().home;

  useGsap(ref, (root) => {
    gsap.fromTo(
      '[data-exp-window]',
      { clipPath: 'inset(14% 18% 14% 18% round 2px)' },
      {
        clipPath: 'inset(0% 0% 0% 0% round 0px)',
        ease: 'none',
        scrollTrigger: { trigger: '[data-exp-stage]', start: 'top 85%', end: 'center 45%', scrub: 0.8 },
      }
    );
    gsap.fromTo('[data-exp-img]', { scale: 1.3 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '[data-exp-stage]', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.fromTo('[data-exp-marquee]', { xPercent: 8 }, { xPercent: -28, ease: 'none', scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  return (
    <section ref={ref} aria-labelledby="experience-title" className="grain relative overflow-hidden bg-espresso py-24 text-cream md:py-32 lg:py-40">
      {/* Oversized label */}
      <div aria-hidden="true" className="pointer-events-none select-none overflow-hidden">
        <p data-exp-marquee className="whitespace-nowrap font-display text-[22vw] font-medium leading-[0.85] tracking-[-0.04em] text-transparent [-webkit-text-stroke:1px_rgb(216_197_169/0.28)] lg:text-[16vw]">
          {experience.backgroundWord}
        </p>
      </div>

      <div className="container-editorial relative -mt-[9vw] lg:-mt-[7vw]">
        <div data-exp-stage className="relative">
          <div data-exp-window className="media-frame aspect-[4/5] sm:aspect-[16/10] lg:aspect-[21/9]">
            <div data-exp-img className="h-full w-full">
              <Img {...imageProps(experience.image)} sizes="100vw" className="h-full w-full object-cover" />
            </div>
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-espresso/10 to-espresso/20" />
            {experience.imageLabel && (
              <span className="absolute right-4 top-4 bg-espresso/70 px-3 py-1.5 font-ui text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-sand backdrop-blur-sm sm:right-6 sm:top-6">
                {experience.imageLabel}
              </span>
            )}
            <div className="absolute bottom-0 left-0 p-6 sm:p-10">
              <span className="inline-flex items-center gap-3 bg-milano-red px-4 py-2 font-ui text-[0.7rem] font-bold uppercase tracking-[0.3em] text-white">
                <span aria-hidden="true" className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/70 motion-reduce:hidden" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
                </span>
                {experience.label}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-10 lg:mt-24 lg:grid-cols-12">
          <SectionHeading id="experience-title" eyebrow={experience.eyebrow} title={experience.title} dark className="lg:col-span-7" titleClassName="max-w-[13ch]" />
          <div className="lg:col-span-4 lg:col-start-9 lg:pt-16">
            <p data-reveal="up" className="lead text-cream/75">{experience.description}</p>
            <div data-reveal="up" className="mt-10 flex flex-wrap gap-3">
              <Button to={experience.cta.to}>{experience.cta.label}</Button>
              <Button to={experience.secondaryCta.to} variant="outline-light">{experience.secondaryCta.label}</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
