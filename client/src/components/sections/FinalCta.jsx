import { useRef } from 'react';
import { gsap } from '../../animations/gsap.js';
import useGsap from '../../animations/useGsap.js';
import useReveal from '../../animations/useReveal.js';
import SplitWords from '../../animations/SplitWords.jsx';
import Button from '../ui/Button.jsx';
import Img from '../ui/Img.jsx';
import FloatingBeans from '../ui/FloatingBeans.jsx';
import { useContent } from '../../content/ContentContext.jsx';
import { imageProps } from '../../content/utils.js';

export default function FinalCta({ content: override }) {
  const ref = useRef(null);
  const home = useContent().home;
  const content = override || home.finalCta;
  const image = imageProps(content.image);
  useReveal(ref);
  // The headline grows into place as the banner scrolls in.
  useGsap(ref, (root) => {
    gsap.fromTo('[data-cta-grow]', { scale: 0.82 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: root, start: 'top bottom', end: 'center 55%', scrub: 0.6 } });
  });

  return (
    <section ref={ref} aria-labelledby="final-cta-title" className="grain relative isolate overflow-hidden bg-espresso py-28 text-cream md:py-40">
      <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div data-parallax="0.1" className="absolute inset-x-0 -top-[15%] h-[130%] w-full opacity-35">
          <Img {...image} alt="" sizes="100vw" className="h-full w-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgb(38_24_17/0.55)_0%,rgb(38_24_17/0.95)_75%)]" />
      </div>
      <FloatingBeans tone="text-sand/20" />
      <div className="container-editorial relative text-center">
        <p data-reveal="up" className="eyebrow mb-8 flex items-center justify-center gap-3 text-sand">
          <span aria-hidden="true" className="h-px w-8 bg-milano-red" />
          {content.description}
          <span aria-hidden="true" className="h-px w-8 bg-milano-red" />
        </p>
        <div data-cta-grow>
          <SplitWords
            id="final-cta-title"
            parts={content.title}
            data-reveal="words"
            lineBreakAfterFirst
            className="mx-auto max-w-6xl font-display font-medium leading-[0.95] tracking-[-0.03em] text-cream text-[clamp(2.6rem,1rem+5.5vw,7.5rem)]"
            accentClassName="italic-accent text-milano-red"
          />
        </div>
        <div data-reveal="up" className="mt-12 flex flex-col justify-center gap-3 sm:flex-row">
          <Button to={content.primary.to}>{content.primary.label}</Button>
          <Button to={content.secondary.to} variant="outline-light">{content.secondary.label}</Button>
        </div>
      </div>
    </section>
  );
}
