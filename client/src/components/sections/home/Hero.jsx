import { useEffect, useRef } from 'react';
import { gsap } from '../../../animations/gsap.js';
import useGsap from '../../../animations/useGsap.js';
import SplitWords from '../../../animations/SplitWords.jsx';
import { introDelay } from '../../../animations/IntroLoader.jsx';
import Button from '../../ui/Button.jsx';
import Img from '../../ui/Img.jsx';
import RotatingBadge from '../../ui/RotatingBadge.jsx';
import { useContent } from '../../../content/ContentContext.jsx';
import { imageProps } from '../../../content/utils.js';

export default function Hero() {
  const ref = useRef(null);
  const { hero } = useContent().home;

  useGsap(ref, (root) => {
    const d = introDelay();
    const tl = gsap.timeline({ delay: d, defaults: { ease: 'expo.out' } });
    tl.fromTo('[data-hero-window]', { clipPath: 'inset(18% 22% 18% 22%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.8, ease: 'expo.inOut' }, 0)
      .fromTo('[data-hero-media]', { scale: 1.5 }, { scale: 1.1, duration: 2.6 }, 0)
      .from('[data-hero-eyebrow]', { y: 20, opacity: 0, duration: 1 }, 0.9)
      .from(root.querySelectorAll('h1 .word-inner'), { yPercent: 120, rotate: 4, duration: 1.4, stagger: 0.08 }, 1)
      .from('[data-hero-accent-line]', { scaleX: 0, duration: 1.4, ease: 'expo.inOut' }, 1.5)
      .from('[data-hero-sub] > *', { y: 30, opacity: 0, duration: 1.1, stagger: 0.12 }, 1.5)
      .from('[data-hero-cta] > *', { y: 24, opacity: 0, duration: 1, stagger: 0.1 }, 1.7)
      .from('[data-hero-side]', { opacity: 0, x: -20, duration: 1.2 }, 1.8);

    // Cinematic scroll-out: image keeps zooming, headline lifts and fades.
    gsap.to('[data-hero-media]', { scale: 1.3, yPercent: 10, ease: 'none', scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('[data-hero-content]', { yPercent: -18, opacity: 0, ease: 'none', scrollTrigger: { trigger: root, start: '30% top', end: 'bottom top', scrub: true } });
  });

  // Subtle pointer parallax on the photograph (fine pointers only).
  useEffect(() => {
    const root = ref.current;
    if (!root || !window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return undefined;
    const target = root.querySelector('[data-hero-pointer]');
    const xTo = gsap.quickTo(target, 'x', { duration: 1.2, ease: 'power3.out' });
    const yTo = gsap.quickTo(target, 'y', { duration: 1.2, ease: 'power3.out' });
    const onMove = (e) => {
      xTo((e.clientX / window.innerWidth - 0.5) * -30);
      yTo((e.clientY / window.innerHeight - 0.5) * -20);
    };
    window.addEventListener('pointermove', onMove);
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  return (
    <section ref={ref} aria-labelledby="hero-title" className="relative isolate flex h-[100svh] min-h-[680px] max-h-[1200px] items-end overflow-hidden bg-espresso text-cream">
      <div data-hero-window className="absolute inset-0 -z-20 overflow-hidden">
        <div data-hero-pointer className="absolute -inset-8">
          <div data-hero-media className="h-full w-full will-change-transform" style={{ transform: 'scale(1.1)' }}>
            <Img {...imageProps(hero.image)} sizes="100vw" priority className="h-full w-full object-cover object-[65%_center]" />
          </div>
        </div>
      </div>
      {/* Cinematic warm grade */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgb(38_24_17/0.95)_0%,rgb(38_24_17/0.7)_38%,rgb(38_24_17/0.15)_70%,rgb(38_24_17/0.45)_100%)]" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-espresso via-transparent to-espresso/40" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-coffee-brown/25 mix-blend-color" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-espresso/50 md:hidden" />
      <div aria-hidden="true" className="grain absolute inset-0 -z-10" />

      {/* Vertical brand rail */}
      <p data-hero-side aria-hidden="true" className="absolute left-5 top-1/2 hidden -translate-y-1/2 items-center gap-4 font-ui text-[0.62rem] font-semibold uppercase tracking-[0.4em] text-cream/55 [writing-mode:vertical-rl] rotate-180 xl:flex">
        <span className="h-16 w-px bg-milano-red" />
        {hero.sideText}
      </p>

      <div data-hero-content className="container-editorial relative pb-14 pt-36 md:pb-16 lg:pb-20">
        <p data-hero-eyebrow className="eyebrow mb-8 flex items-center gap-3 text-sand">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-milano-red" />
          {hero.eyebrow}
        </p>

        <SplitWords
          as="h1"
          id="hero-title"
          parts={hero.headline}
          className="max-w-[12ch] font-display font-medium leading-[0.92] tracking-[-0.035em] text-cream text-shadow-soft text-[clamp(3rem,1.2rem+7.4vw,9.5rem)]"
          accentClassName="italic-accent text-milano-red [text-shadow:none]"
        />
        <span data-hero-accent-line aria-hidden="true" className="mt-6 block h-[3px] w-28 origin-left bg-milano-red md:w-40" />

        <div className="mt-10 grid items-end gap-10 md:grid-cols-12">
          <div data-hero-sub className="md:col-span-6 lg:col-span-5">
            <p className="font-display text-xl leading-snug text-cream md:text-2xl">{hero.subheadline}</p>
            <p className="mt-4 max-w-md text-[0.98rem] leading-relaxed text-cream/70">{hero.description}</p>
          </div>
          <div className="flex flex-col gap-8 md:col-span-6 md:flex-row md:items-end md:justify-end lg:col-span-7">
            <div data-hero-cta className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button to={hero.primaryCta.to}>{hero.primaryCta.label}</Button>
              <Button to={hero.secondaryCta.to} variant="outline-light">{hero.secondaryCta.label}</Button>
            </div>
            <RotatingBadge text={hero.badgeText} className="hidden w-32 shrink-0 md:block lg:w-40" />
          </div>
        </div>
      </div>
    </section>
  );
}
