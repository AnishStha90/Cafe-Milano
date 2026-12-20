import { useRef } from 'react';
import Seo from '../components/ui/Seo.jsx';
import PageHero from '../components/sections/PageHero.jsx';
import FinalCta from '../components/sections/FinalCta.jsx';
import SectionHeading, { Eyebrow } from '../components/ui/SectionHeading.jsx';
import Img from '../components/ui/Img.jsx';
import PlaceholderBadge from '../components/ui/PlaceholderBadge.jsx';
import Divider from '../components/ui/Divider.jsx';
import FloatingBeans from '../components/ui/FloatingBeans.jsx';
import useReveal from '../animations/useReveal.js';
import { images } from '../data/images.js';
import { about } from '../data/content.js';

function renderPara(text) {
  // Paragraphs beginning with [PLACEHOLDER] get a visible badge instead of the raw marker.
  if (text.startsWith('[PLACEHOLDER]')) {
    return (
      <>
        <PlaceholderBadge className="mb-3">Awaiting approved copy</PlaceholderBadge>
        <span className="block">{text.replace('[PLACEHOLDER] ', '')}</span>
      </>
    );
  }
  return text;
}

export default function About() {
  const ref = useRef(null);
  useReveal(ref);

  return (
    <>
      <Seo title="About Us" description="Cafe Milano is a coffee importer bringing carefully selected coffee and exceptional coffee experiences closer to Nepal." />
      <PageHero eyebrow={about.hero.eyebrow} title={about.hero.title} description={about.hero.description} image={images.latteArt} />

      <div ref={ref}>
        {/* Our Story */}
        <section aria-labelledby="story-title" className="section-pad relative overflow-hidden bg-cream">
          <FloatingBeans preset="sparse" />
          <div className="container-editorial grid gap-16 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <SectionHeading id="story-title" eyebrow={about.story.eyebrow} title={about.story.title} size="display-md" />
              <div className="mt-10 space-y-6">
                {about.story.paragraphs.map((p, i) => (
                  <p key={i} data-reveal="up" className="body-copy text-muted-strong">{renderPara(p)}</p>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-5 gap-4 lg:col-span-6 lg:col-start-7">
              <div data-reveal="mask" className="media-frame col-span-3 aspect-[3/4]">
                <Img {...images.heroBeans} sizes="(min-width: 1024px) 28vw, 60vw" className="h-full w-full object-cover" />
              </div>
              <div className="col-span-2 flex flex-col justify-end gap-4">
                <div data-reveal="mask" data-delay="0.2" className="media-frame aspect-square">
                  <Img {...images.blackCup} sizes="(min-width: 1024px) 18vw, 40vw" className="h-full w-full object-cover" />
                </div>
                <p data-reveal="up" className="font-display text-lg italic leading-snug text-coffee-brown">“A cup of coffee can be something more.”</p>
              </div>
            </div>
          </div>
        </section>

        {/* Philosophy */}
        <section aria-labelledby="philosophy-title" className="grain relative overflow-hidden bg-espresso py-24 text-cream md:py-32">
          <div className="container-editorial grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Eyebrow dark>{about.philosophy.eyebrow}</Eyebrow>
            </div>
            <div className="lg:col-span-8">
              <SectionHeading id="philosophy-title" title={about.philosophy.title} dark size="display-lg" />
              <p data-reveal="up" className="lead mt-10 max-w-2xl text-cream/75">{about.philosophy.text}</p>
            </div>
          </div>
        </section>

        {/* Commitment */}
        <section aria-labelledby="commitment-title" className="section-pad bg-cream">
          <div className="container-editorial">
            <div className="grid gap-12 lg:grid-cols-12">
              <div data-reveal="mask" className="media-frame aspect-[4/3] lg:col-span-7 lg:aspect-auto lg:min-h-[520px]">
                <div data-parallax="0.06" className="absolute inset-x-0 -top-[10%] h-[120%] w-full">
                  <Img {...images.pourOver} sizes="(min-width: 1024px) 55vw, 100vw" className="h-full w-full object-cover" />
                </div>
              </div>
              <div className="lg:col-span-4 lg:col-start-9 lg:self-center">
                <h2 id="commitment-title" data-reveal="up" className="eyebrow mb-10 flex items-center gap-3 text-coffee-brown">
                  <span aria-hidden="true" className="h-px w-8 bg-milano-red" />
                  {about.commitment.eyebrow}
                </h2>
                <ol data-reveal="stagger" className="space-y-10">
                  {about.commitment.items.map((item, i) => (
                    <li key={item.title} className="flex gap-6 border-t border-espresso/12 pt-6">
                      <span aria-hidden="true" className="font-display text-sm italic text-muted">0{i + 1}</span>
                      <div>
                        <h3 className="font-display text-2xl text-espresso">{item.title}</h3>
                        <p className="mt-2 text-[0.95rem] leading-relaxed text-muted-strong">{item.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        <Divider />

        {/* Values */}
        <section aria-labelledby="values-title" className="section-pad bg-cream">
          <div className="container-editorial">
            <SectionHeading id="values-title" eyebrow={about.values.eyebrow} title={about.values.title} align="center" className="max-w-3xl" />
            <ul data-reveal="stagger" className="mt-16 grid gap-px bg-espresso/10 sm:grid-cols-2 lg:mt-24 lg:grid-cols-4">
              {about.values.items.map((v) => (
                <li key={v.title} className="group bg-cream p-8 transition-colors duration-500 hover:bg-white lg:p-10">
                  <span aria-hidden="true" className="mb-10 block h-2 w-2 rounded-full bg-coffee-green transition-transform duration-500 group-hover:scale-150" />
                  <h3 className="display-sm text-espresso">{v.title}</h3>
                  <p className="mt-4 text-[0.95rem] leading-relaxed text-muted-strong">{v.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      <FinalCta
        content={{
          title: ['Discover Coffee', { text: 'With Cafe Milano.', accent: true }],
          description: 'Explore our collection',
          primary: { label: 'Explore Our Coffee', to: '/our-coffee' },
          secondary: { label: 'Contact Us', to: '/contact' },
        }}
        image={images.blackCup}
      />
    </>
  );
}
