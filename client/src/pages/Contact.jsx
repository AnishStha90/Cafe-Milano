import { useRef } from 'react';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import Seo from '../components/ui/Seo.jsx';
import PageHero from '../components/sections/PageHero.jsx';
import BusinessEnquiry from '../components/sections/BusinessEnquiry.jsx';
import ContactForm from '../components/forms/ContactForm.jsx';
import BrandIcon from '../components/ui/BrandIcons.jsx';
import PlaceholderBadge from '../components/ui/PlaceholderBadge.jsx';
import { Eyebrow } from '../components/ui/SectionHeading.jsx';
import useReveal from '../animations/useReveal.js';
import { site } from '../config/site.js';

function Detail({ icon: Icon, label, value, href }) {
  return (
    <li className="flex gap-5 border-t border-espresso/12 py-6">
      <Icon aria-hidden="true" strokeWidth={1.4} className="mt-0.5 h-5 w-5 shrink-0 text-coffee-brown" />
      <div>
        <p className="eyebrow text-[0.62rem] text-muted-strong">{label}</p>
        {value ? (
          href ? <a href={href} className="mt-1.5 block text-lg text-espresso hover:text-coffee-brown">{value}</a> : <p className="mt-1.5 text-lg text-espresso">{value}</p>
        ) : (
          <p className="mt-2"><PlaceholderBadge>To be confirmed</PlaceholderBadge></p>
        )}
      </div>
    </li>
  );
}

export default function Contact() {
  const ref = useRef(null);
  useReveal(ref);
  const { contact } = site;

  return (
    <>
      <Seo title="Contact Us" description="Get in touch with Cafe Milano for general, wholesale, distribution and partnership enquiries." />
      <PageHero
        variant="plain"
        eyebrow="Contact"
        title={['Let’s Talk', { text: 'Coffee.', accent: true }]}
        description="Questions, ideas or business opportunities — we would love to hear from you."
      />

      <div ref={ref}>
        <section aria-labelledby="contact-form-title" className="bg-cream pb-24 md:pb-32">
          <div className="container-editorial grid gap-16 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <ul data-reveal="stagger" aria-label="Contact details">
                <Detail icon={MapPin} label="Address" value={contact.address} />
                <Detail icon={Mail} label="Email" value={contact.email} href={contact.email ? `mailto:${contact.email}` : undefined} />
                <Detail icon={Phone} label="Phone" value={contact.phone} href={contact.phone ? `tel:${contact.phone.replace(/\s/g, '')}` : undefined} />
                <Detail icon={Clock} label="Hours" value={contact.hours} />
              </ul>
              <div data-reveal="up" className="border-t border-espresso/12 pt-6">
                <p className="eyebrow mb-4 text-[0.62rem] text-muted-strong">Follow</p>
                <ul className="flex gap-2" aria-label="Social media">
                  {site.social.map((s) => (
                    <li key={s.label}>
                      {s.url ? (
                        <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="grid h-11 w-11 place-items-center border border-espresso/20 text-espresso hover:border-espresso">
                          <BrandIcon name={s.icon} />
                        </a>
                      ) : (
                        <span title={`${s.label} — link coming soon`} className="grid h-11 w-11 place-items-center border border-espresso/10 text-espresso/35">
                          <BrandIcon name={s.icon} />
                          <span className="sr-only">{s.label} (coming soon)</span>
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-7 lg:col-start-6">
              <div data-reveal="up" className="mb-10">
                <Eyebrow>General enquiries</Eyebrow>
                <h2 id="contact-form-title" className="display-md mt-5 text-espresso">
                  Send us a <span className="italic-accent text-coffee-brown">message.</span>
                </h2>
              </div>
              <div data-reveal="up">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>

        {/* Map placeholder until the address is confirmed */}
        <section aria-label="Location" className="bg-cream pb-6">
          <div className="container-editorial">
            {contact.mapEmbedUrl ? (
              <iframe
                title="Cafe Milano location map"
                src={contact.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="aspect-[16/7] w-full border-0 grayscale-[30%]"
              />
            ) : (
              <div data-reveal="mask" className="grain relative grid aspect-[4/3] place-items-center overflow-hidden bg-espresso text-center text-cream sm:aspect-[16/7]">
                <svg aria-hidden="true" className="absolute inset-0 h-full w-full opacity-[0.12]" preserveAspectRatio="none">
                  <defs>
                    <pattern id="map-grid" width="48" height="48" patternUnits="userSpaceOnUse">
                      <path d="M48 0H0v48" fill="none" stroke="#D8C5A9" strokeWidth="0.6" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#map-grid)" />
                </svg>
                <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full opacity-[0.18]">
                  <path d="M0 70 C 25 60, 40 85, 60 55 S 90 40, 100 48" fill="none" stroke="#D8C5A9" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
                </svg>
                <div className="relative px-6">
                  <MapPin aria-hidden="true" className="mx-auto h-8 w-8 text-milano-red" strokeWidth={1.4} />
                  <p className="display-sm mt-5">Location coming soon</p>
                  <p className="mx-auto mt-3 max-w-sm text-sm text-cream/65">
                    The map will appear here once the Cafe Milano address is confirmed.
                  </p>
                </div>
              </div>
            )}
          </div>
        </section>
      </div>

      <BusinessEnquiry id="business-enquiry" />
    </>
  );
}
