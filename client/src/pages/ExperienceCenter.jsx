import { useRef } from 'react';
import { Coffee, Droplets, Gauge, GraduationCap, Users } from 'lucide-react';
import Seo from '../components/ui/Seo.jsx';
import PageHero from '../components/sections/PageHero.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import Img from '../components/ui/Img.jsx';
import Button from '../components/ui/Button.jsx';
import PlaceholderBadge from '../components/ui/PlaceholderBadge.jsx';
import FloatingBeans from '../components/ui/FloatingBeans.jsx';
import LaunchNotifyForm from '../components/forms/LaunchNotifyForm.jsx';
import useReveal from '../animations/useReveal.js';
import { gsap } from '../animations/gsap.js';
import useGsap from '../animations/useGsap.js';
import { images } from '../data/images.js';
import { experience } from '../data/content.js';

const ICONS = { coffee: Coffee, droplets: Droplets, graduation: GraduationCap, machine: Gauge, users: Users };

export default function ExperienceCenter() {
  const ref = useRef(null);
  useReveal(ref);

  // Big "Coming Soon" lettering rises as the announcement band enters.
  useGsap(ref, () => {
    gsap.from('[data-soon] span', {
      yPercent: 100,
      duration: 1.4,
      stagger: 0.04,
      ease: 'expo.out',
      scrollTrigger: { trigger: '[data-soon]', start: 'top 85%', toggleActions: 'play none none none' },
    });
  });

  return (
    <>
      <Seo
        title="Experience Center — Launching Soon"
        description="The Cafe Milano Coffee Experience Center is coming soon: a dedicated space to explore, taste and experience the world of coffee. Sign up for launch updates."
      />
      <PageHero
        eyebrow={experience.hero.eyebrow}
        title={experience.hero.title}
        description={experience.hero.description}
        image={images.interior2}
        imageLabel="Conceptual visual"
        badge={
          <span className="inline-flex items-center gap-2 bg-milano-red px-3 py-1.5 font-ui text-[0.62rem] font-bold uppercase tracking-[0.26em] text-white">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-white" /> Launching Soon
          </span>
        }
      >
        <div className="mt-8">
          <Button href="#notify">Stay Updated</Button>
        </div>
      </PageHero>

      <div ref={ref}>
        {/* Announcement band */}
        <section aria-label="Launching soon" className="overflow-hidden border-b border-espresso/10 bg-cream py-14 md:py-20">
          <div className="container-editorial">
            <p data-soon aria-label="Coming soon" className="flex flex-wrap items-baseline justify-between gap-x-6 font-display text-[16vw] font-medium uppercase leading-[0.9] tracking-[-0.03em] text-espresso md:text-[11vw]">
              <span aria-hidden="true" className="inline-flex">
                {'Coming'.split('').map((c, i) => (
                  <span key={`a${i}`} className="inline-block overflow-hidden"><span className="inline-block">{c}</span></span>
                ))}
              </span>
              <span aria-hidden="true" className="italic-accent inline-block normal-case text-milano-red">
                <span className="inline-block">soon</span>
              </span>
            </p>
            <div className="mt-8 flex flex-col gap-3 border-t border-espresso/12 pt-6 text-sm text-muted-strong sm:flex-row sm:justify-between">
              <p>Launch date to be announced.</p>
              <p>Location details will be shared closer to opening.</p>
            </div>
          </div>
        </section>

        {/* Concept */}
        <section aria-labelledby="concept-title" className="section-pad relative overflow-hidden bg-cream">
          <FloatingBeans preset="sparse" />
          <div className="container-editorial grid gap-16 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <SectionHeading id="concept-title" eyebrow={experience.concept.eyebrow} title={experience.concept.title} size="display-md" />
              <div className="mt-10 space-y-5">
                {experience.concept.paragraphs.map((p, i) => (
                  <p key={i} data-reveal="up" className="body-copy text-muted-strong">{p}</p>
                ))}
              </div>
            </div>
            <div className="relative lg:col-span-6 lg:col-start-7">
              <div data-reveal="mask" className="media-frame aspect-[4/5] w-[85%]">
                <Img {...images.interior} sizes="(min-width: 1024px) 40vw, 85vw" className="h-full w-full object-cover" />
              </div>
              <div data-reveal="mask" data-delay="0.2" className="media-frame absolute -bottom-12 right-0 aspect-[3/4] w-[42%] border-[10px] border-cream">
                <Img {...images.heroPour} sizes="(min-width: 1024px) 18vw, 40vw" className="h-full w-full object-cover" />
              </div>
              <p className="mt-6 font-ui text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-muted-strong">
                Conceptual visuals — not the final space
              </p>
            </div>
          </div>
        </section>

        {/* Planned experiences */}
        <section aria-labelledby="planned-title" className="grain relative overflow-hidden bg-espresso py-24 text-cream md:py-32">
          <div className="container-editorial">
            <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
              <SectionHeading id="planned-title" eyebrow="Planned Experiences" title={['What You May', { text: 'Discover.', accent: true }]} dark />
              <div data-reveal="up"><PlaceholderBadge dark>Subject to confirmation</PlaceholderBadge></div>
            </div>
            <ul data-reveal="stagger" className="mt-16 grid gap-px bg-cream/10 sm:grid-cols-2 lg:grid-cols-5">
              {experience.categories.map((c, i) => {
                const Icon = ICONS[c.icon] || Coffee;
                return (
                  <li key={c.value} className="group bg-espresso p-8 transition-colors duration-500 hover:bg-espresso-soft">
                    <div className="flex items-center justify-between">
                      <Icon aria-hidden="true" strokeWidth={1.3} className="h-8 w-8 text-sand transition-colors group-hover:text-white" />
                      <span aria-hidden="true" className="font-display text-sm italic text-sand/60">0{i + 1}</span>
                    </div>
                    <h3 className="mt-12 font-display text-xl text-cream">{c.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-cream/65">{c.text}</p>
                  </li>
                );
              })}
            </ul>
            <p data-reveal="up" className="mt-8 text-sm text-cream/55">{experience.categoriesNote}</p>
          </div>
        </section>

        {/* Notify */}
        <section id="notify" aria-labelledby="notify-title" className="relative scroll-mt-24 overflow-hidden bg-roast text-cream">
          <div className="grid lg:grid-cols-2">
            <div className="relative min-h-[320px] lg:min-h-full">
              <div data-reveal="mask" className="media-frame absolute inset-0">
                <Img {...images.latteArt} sizes="(min-width: 1024px) 50vw, 100vw" className="h-full w-full object-cover" />
              </div>
            </div>
            <div className="px-5 py-20 sm:px-10 md:py-28 lg:px-16 xl:px-24">
              <SectionHeading id="notify-title" eyebrow="Launch Updates" title={['Be the First', { text: 'to Know.', accent: true }]} dark size="display-md" />
              <p data-reveal="up" className="lead mb-12 mt-6 max-w-lg text-cream/75">
                Leave your details and we will let you know as soon as the Cafe Milano Coffee Experience Center opens its doors.
              </p>
              <div data-reveal="up">
                <LaunchNotifyForm />
              </div>
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section aria-labelledby="exp-contact-title" className="bg-cream py-20 md:py-28">
          <div className="container-editorial flex flex-col items-start justify-between gap-10 md:flex-row md:items-center">
            <h2 id="exp-contact-title" data-reveal="up" className="display-md max-w-2xl text-espresso">
              Interested in partnering on the <span className="italic-accent text-coffee-brown">Experience Center?</span>
            </h2>
            <div data-reveal="up" className="flex flex-col gap-3 sm:flex-row">
              <Button to="/contact#business-enquiry">Business Enquiry</Button>
              <Button to="/contact" variant="outline-dark">Contact Us</Button>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
