import { useRef } from 'react';
import { ArrowDown } from 'lucide-react';
import { gsap } from '../../../animations/gsap.js';
import useGsap from '../../../animations/useGsap.js';
import SplitWords from '../../../animations/SplitWords.jsx';
import Button from '../../ui/Button.jsx';
import Img from '../../ui/Img.jsx';
import { images } from '../../../data/images.js';
import { home } from '../../../data/content.js';

export default function Hero() {
  const ref = useRef(null);
  const { hero } = home;

  useGsap(ref, (root) => {
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.from('[data-hero-curtain]', { scaleY: 1, duration: 1.4, ease: 'expo.inOut' }, 0)
      .fromTo('[data-hero-media]', { scale: 1.32 }, { scale: 1.08, duration: 2.6 }, 0.15)
      .from('[data-hero-eyebrow]', { y: 20, opacity: 0, duration: 1 }, 0.7)
      .from(root.querySelectorAll('h1 .word-inner'), { yPercent: 115, rotate: 3, duration: 1.3, stagger: 0.07 }, 0.8)
      .from('[data-hero-sub] > *', { y: 28, opacity: 0, duration: 1.1, stagger: 0.12 }, 1.25)
      .from('[data-hero-cta] > *', { y: 22, opacity: 0, duration: 1, stagger: 0.1 }, 1.45)
      .from('[data-hero-meta]', { opacity: 0, duration: 1.2 }, 1.7);

    // Slow cinematic drift + parallax as the visitor scrolls away.
    gsap.to('[data-hero-media]', {
      scale: 1.2,
      yPercent: 8,
      ease: 'none',
      scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true },
    });
    gsap.to('[data-hero-content]', {
      yPercent: -12,
      opacity: 0.2,
      ease: 'none',
      scrollTrigger: { trigger: root, start: 'center center', end: 'bottom top', scrub: true },
    });
  });

  return (
    <section ref={ref} aria-labelledby="hero-title" className="relative isolate flex min-h-[640px] items-end overflow-hidden bg-espresso text-cream h-[100svh] max-h-[1100px]">
      <div className="absolute inset-0 -z-20 overflow-hidden">
        <div data-hero-media className="h-full w-full origin-center will-change-transform" style={{ transform: 'scale(1.08)' }}>
          <Img {...images.heroPour} sizes="100vw" priority className="h-full w-full object-cover object-[60%_center]" />
        </div>
      </div>
      {/* Warm cinematic grade */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_70%_35%,transparent_0%,rgb(38_24_17/0.35)_55%,rgb(38_24_17/0.85)_100%)]" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-espresso via-espresso/45 to-espresso/10" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-coffee-brown/20 mix-blend-multiply" />
      <div data-hero-curtain aria-hidden="true" className="absolute inset-0 z-10 origin-top scale-y-0 bg-espresso" />

      <div data-hero-content className="container-editorial relative pb-16 pt-32 md:pb-20 lg:pb-24">
        <p data-hero-eyebrow className="eyebrow mb-7 flex items-center gap-3 text-sand">
          <span aria-hidden="true" className="h-px w-10 bg-milano-red" />
          {hero.eyebrow}
        </p>

        <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-8">
          <SplitWords
            as="h1"
            id="hero-title"
            parts={hero.headline.map((w) => (typeof w === 'string' ? w : { ...w }))}
            className="display-xl text-shadow-soft max-w-[13ch] lg:col-span-8"
            accentClassName="italic-accent text-sand"
          />

          <div className="lg:col-span-4 lg:pb-3">
            <div data-hero-sub>
              <p className="font-display text-xl leading-snug text-cream md:text-2xl">{hero.subheadline}</p>
              <p className="mt-5 max-w-md text-[0.98rem] leading-relaxed text-cream/75">{hero.description}</p>
            </div>
            <div data-hero-cta className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button to={hero.primaryCta.to}>{hero.primaryCta.label}</Button>
              <Button to={hero.secondaryCta.to} variant="outline-light">{hero.secondaryCta.label}</Button>
            </div>
          </div>
        </div>

        <div data-hero-meta className="mt-14 hidden items-center justify-between border-t border-cream/15 pt-6 md:flex">
          <a href="#introduction" className="group flex items-center gap-3 font-ui text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-cream/70 hover:text-white">
            <span className="grid h-10 w-10 place-items-center rounded-full border border-cream/30 transition-colors group-hover:border-milano-red">
              <ArrowDown aria-hidden="true" className="h-4 w-4 transition-transform duration-500 group-hover:translate-y-0.5" />
            </span>
            Scroll to discover
          </a>
          <p className="font-ui text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-cream/60">Coffee Importer · Nepal</p>
        </div>
      </div>
    </section>
  );
}
