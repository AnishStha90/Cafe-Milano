import { useRef, useState } from 'react';
import { Building2, Handshake, MessageSquare, Truck } from 'lucide-react';
import useReveal from '../../animations/useReveal.js';
import SectionHeading from '../ui/SectionHeading.jsx';
import BusinessEnquiryForm from '../forms/BusinessEnquiryForm.jsx';
import { useContent } from '../../content/ContentContext.jsx';
import { BUSINESS_TYPES } from '../../content/constants.js';
import cn from '../../utils/cn.js';

const ICONS = { wholesale: Building2, distribution: Truck, partnership: Handshake, general: MessageSquare };

/** Business & wholesale enquiry block — used on the homepage and the contact page. */
export default function BusinessEnquiry({ id = 'business-enquiry', headingLevel = 'h2' }) {
  const ref = useRef(null);
  useReveal(ref);
  const [preset, setPreset] = useState('');
  const { business, contact } = useContent();
  const categories = BUSINESS_TYPES.map((value) => ({ value, ...business.categories[value] }));

  return (
    <section id={id} ref={ref} aria-labelledby={`${id}-title`} className="section-pad relative scroll-mt-24 bg-cream">
      <div className="container-editorial grid gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <SectionHeading id={`${id}-title`} as={headingLevel} eyebrow={business.eyebrow} title={business.title} size="display-md" titleClassName="max-w-[19ch]" />
          <p data-reveal="up" className="lead mt-8 max-w-md text-muted-strong">{business.description}</p>

          <ul data-reveal="stagger" className="mt-12 border-t border-espresso/12" aria-label="Enquiry categories">
            {categories.map((c) => {
              const Icon = ICONS[c.value];
              const active = preset === c.value;
              return (
                <li key={c.value} className="border-b border-espresso/12">
                  <button
                    type="button"
                    onClick={() => {
                      setPreset(c.value);
                      document.getElementById(`${id}-form`)?.querySelector('select')?.focus({ preventScroll: true });
                    }}
                    aria-pressed={active}
                    className="group flex w-full items-start gap-5 py-5 text-left"
                  >
                    <Icon aria-hidden="true" strokeWidth={1.4} className={cn('mt-1 h-5 w-5 shrink-0 transition-colors', active ? 'text-milano-red' : 'text-coffee-brown')} />
                    <span className="flex-1">
                      <span className="block font-display text-lg text-espresso">{c.label}</span>
                      <span className="mt-1 block text-sm text-muted-strong">{c.text}</span>
                    </span>
                    <span aria-hidden="true" className={cn('mt-2 h-2 w-2 shrink-0 rounded-full transition-colors', active ? 'bg-milano-red' : 'bg-espresso/15 group-hover:bg-espresso/40')} />
                  </button>
                </li>
              );
            })}
          </ul>
          {contact.businessEmail && (
            <p data-reveal="up" className="mt-8 text-sm text-muted-strong">
              {business.emailPrompt} <a href={`mailto:${contact.businessEmail}`} className="text-espresso underline underline-offset-4">{contact.businessEmail}</a>
            </p>
          )}
        </div>

        <div id={`${id}-form`} data-reveal="up" className="bg-white px-6 py-10 shadow-[0_30px_80px_-40px_rgb(38_24_17/0.35)] sm:px-10 sm:py-12 lg:col-span-6 lg:col-start-7 lg:self-start lg:px-14 lg:py-14">
          <p className="eyebrow mb-2 text-coffee-brown">{business.formEyebrow}</p>
          <p className="mb-10 font-display text-2xl text-espresso">{business.formTitle}</p>
          <BusinessEnquiryForm presetType={preset} />
        </div>
      </div>
    </section>
  );
}
