import { useRef } from 'react';
import useReveal from '../../../animations/useReveal.js';
import FillText from '../../../animations/FillText.jsx';
import SectionHeading from '../../ui/SectionHeading.jsx';
import Button from '../../ui/Button.jsx';
import Img from '../../ui/Img.jsx';
import { useContent } from '../../../content/ContentContext.jsx';
import { imageProps } from '../../../content/utils.js';

export default function Introduction() {
  const ref = useRef(null);
  useReveal(ref);
  const { intro } = useContent().home;

  return (
    <section id="introduction" ref={ref} aria-labelledby="intro-title" className="relative py-16 md:py-28 overflow-hidden bg-cream">
      <div className="container-editorial grid items-center gap-16 lg:grid-cols-12 lg:gap-8">
        {/* Image composition */}
        <div className="relative lg:col-span-6 lg:pr-6">
          <div data-reveal="photo" className="media-frame aspect-[4/5] w-[88%] sm:w-[78%] lg:w-[86%]">
            <div data-parallax="0.06" className="absolute inset-x-0 -top-[10%] h-[120%] w-full">
              <Img {...imageProps(intro.imageMain)} sizes="(min-width: 1024px) 40vw, 85vw" className="h-full w-full object-cover" />
            </div>
          </div>
          <div data-reveal="photo" data-delay="0.25" className="media-frame absolute -bottom-10 right-0 aspect-square w-[44%] border-[10px] border-cream sm:w-[38%] lg:-bottom-14 lg:w-[42%]">
            <Img {...imageProps(intro.imageSmall)} sizes="(min-width: 1024px) 18vw, 40vw" className="h-full w-full object-cover" />
          </div>
          <p data-reveal="up" className="absolute -left-1 top-6 hidden origin-top-left -rotate-90 -translate-x-full font-ui text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-muted-strong lg:block">
            {intro.sideText}
          </p>
        </div>

        {/* Copy */}
        <div className="lg:col-span-5 lg:col-start-8">
          <span data-reveal="up" aria-hidden="true" className="mb-6 hidden font-display text-[5.5rem] italic leading-none text-milano-red lg:block lg:text-[7.5rem]">01</span>
          <SectionHeading id="intro-title" eyebrow={intro.eyebrow} title={intro.title} size="display-md" titleClassName="max-w-[16ch]" />
          <FillText className="mt-8 font-display text-2xl leading-snug text-espresso md:text-[1.75rem]">{intro.lead}</FillText>
          <p data-reveal="up" className="body-copy mt-5 text-muted-strong">{intro.body}</p>
          <div data-reveal="up" className="mt-10 flex flex-wrap items-center gap-6">
            <Button to={intro.cta.to} variant="dark">{intro.cta.label}</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
