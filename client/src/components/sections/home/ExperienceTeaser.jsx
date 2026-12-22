import { useRef } from 'react';
import { gsap, MOTION_OK, PINNED_OK } from '../../../animations/gsap.js';
import useGsap from '../../../animations/useGsap.js';
import SectionHeading from '../../ui/SectionHeading.jsx';
import Button from '../../ui/Button.jsx';
import Img from '../../ui/Img.jsx';
import { useContent } from '../../../content/ContentContext.jsx';
import { imageProps } from '../../../content/utils.js';

/**
 * The Experience Center announcement — the homepage's signature moment.
 * Large screens: the scene holds in place while the photo opens from a small window to the full
 * screen, then the text rises over it. Phones and tablets: the photo opens as it scrolls past.
 * Without animation the photo is simply shown open, with the text over (or under) it.
 */
export default function ExperienceTeaser() {
  const ref = useRef(null);
  const { experience } = useContent().home;

  useGsap(
    ref,
    (root) => {
      const scene = root.querySelector('[data-exp-scene]');
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: scene, start: 'top top', end: '+=110%', scrub: 0.6, pin: true, anticipatePin: 1, refreshPriority: 2 },
      });
      tl.fromTo('[data-exp-window]', { clipPath: 'inset(30% 32% 22% 32%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1 }, 0)
        .fromTo('[data-exp-img]', { scale: 1.35 }, { scale: 1, duration: 1 }, 0)
        .fromTo('[data-exp-marquee]', { xPercent: 4 }, { xPercent: -30, duration: 1 }, 0)
        .from('[data-exp-shade]', { opacity: 0, duration: 0.35 }, 0.6)
        .from('[data-exp-copy] > *', { y: 70, opacity: 0, duration: 0.35, stagger: 0.12, ease: 'power2.out' }, 0.75)
        .to({}, { duration: 0.2 });
    },
    [],
    PINNED_OK
  );

  useGsap(
    ref,
    (root) => {
      const scene = root.querySelector('[data-exp-scene]');
      gsap.fromTo(
        '[data-exp-window]',
        { clipPath: 'inset(14% 18% 14% 18%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: '[data-exp-window]', start: 'top 90%', end: 'center 50%', scrub: 0.6 } }
      );
      gsap.fromTo('[data-exp-img]', { scale: 1.3 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '[data-exp-window]', start: 'top bottom', end: 'bottom top', scrub: true } });
      gsap.fromTo('[data-exp-marquee]', { xPercent: 8 }, { xPercent: -28, ease: 'none', scrollTrigger: { trigger: scene, start: 'top bottom', end: 'bottom top', scrub: true } });
    },
    [],
    `${MOTION_OK} and (max-width: 1023.98px), ${MOTION_OK} and (max-height: 599.98px)`
  );

  return (
    <section ref={ref} aria-labelledby="experience-title" className="relative overflow-hidden bg-espresso text-cream">
      <div data-exp-scene className="relative py-16 lg:flex lg:h-svh lg:min-h-[600px] lg:items-end lg:py-0">
        {/* Oversized label, seen around the photo until it fills the screen */}
        <p
          data-exp-marquee
          aria-hidden="true"
          className="pointer-events-none select-none whitespace-nowrap font-display text-[22vw] font-medium leading-[0.85] tracking-[-0.04em] text-transparent [-webkit-text-stroke:1px_rgb(216_197_169/0.45)] lg:absolute lg:left-0 lg:top-1/2 lg:-translate-y-1/2 lg:text-[20vw]"
        >
          {experience.backgroundWord}
        </p>

        <div className="relative -mt-[9vw] px-5 sm:px-8 lg:absolute lg:inset-0 lg:mt-0 lg:px-0">
          <div data-exp-window className="media-frame aspect-square sm:aspect-[16/10] lg:aspect-auto lg:h-full">
            <div data-exp-img className="h-full w-full">
              <Img {...imageProps(experience.image)} sizes="100vw" className="h-full w-full object-cover" />
            </div>
            <div data-exp-shade aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-espresso/10 to-espresso/20 lg:from-espresso lg:via-espresso/70 lg:to-espresso/30" />
            {experience.imageLabel && (
              <span className="absolute right-4 top-4 bg-espresso/70 px-3 py-1.5 font-ui text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-sand backdrop-blur-sm sm:right-6 sm:top-6 lg:right-12 lg:top-32">
                {experience.imageLabel}
              </span>
            )}
          </div>
        </div>

        <div data-exp-copy className="container-editorial relative mt-8 grid gap-6 lg:mt-0 lg:grid-cols-12 lg:items-end lg:gap-10 lg:pb-16">
          <div className="lg:col-span-7">
            <span className="mb-8 inline-flex items-center gap-3 bg-milano-red px-4 py-2 font-ui text-[0.7rem] font-bold uppercase tracking-[0.3em] text-white">
              <span aria-hidden="true" className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/70 motion-reduce:hidden" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
              </span>
              {experience.label}
            </span>
            <SectionHeading id="experience-title" eyebrow={experience.eyebrow} title={experience.title} dark reveal={false} titleClassName="max-w-[13ch]" />
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="lead text-cream/85">{experience.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to={experience.cta.to}>{experience.cta.label}</Button>
              <Button to={experience.secondaryCta.to} variant="outline-light">{experience.secondaryCta.label}</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
