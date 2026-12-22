import { useRef } from 'react';
import useReveal from '../../../animations/useReveal.js';
import SectionHeading from '../../ui/SectionHeading.jsx';
import Button from '../../ui/Button.jsx';
import { useContent } from '../../../content/ContentContext.jsx';

/** Short business invitation. The enquiry form itself lives on the Contact page. */
export default function BusinessTeaser() {
  const ref = useRef(null);
  useReveal(ref);
  const { business } = useContent();

  return (
    <section ref={ref} aria-labelledby="business-teaser-title" className="bg-cream-deep py-16 md:py-24">
      <div className="container-editorial grid gap-8 lg:grid-cols-12 lg:items-end">
        <SectionHeading id="business-teaser-title" eyebrow={business.eyebrow} title={business.title} size="display-md" className="lg:col-span-7" titleClassName="max-w-[19ch]" />
        <div className="lg:col-span-4 lg:col-start-9">
          <p data-reveal="up" className="body-copy text-muted-strong">{business.description}</p>
          <div data-reveal="up" className="mt-6">
            <Button to={business.homeCta.to}>{business.homeCta.label}</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
