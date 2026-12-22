import { useRef } from 'react';
import useReveal from '../../../animations/useReveal.js';
import useApiResource from '../../../hooks/useApiResource.js';
import { getGallery } from '../../../services/contentService.js';
import { fallbackGallery, fallbackProducts } from '../../../data/fallbackContent.js';
import { useContent } from '../../../content/ContentContext.jsx';
import SectionHeading from '../../ui/SectionHeading.jsx';
import Button from '../../ui/Button.jsx';
import SwipeRow from '../../ui/SwipeRow.jsx';
import GalleryItem from '../../gallery/GalleryItem.jsx';

const COUNT = 4;
const photoKey = (url) => String(url || '').split('?')[0];

/** Picks gallery photos that are not already used elsewhere on the home page, topping up with the rest. */
function pickFresh(items, home) {
  const used = new Set(
    [home.hero.image, home.intro.imageMain, home.intro.imageSmall, home.experience.image, home.why.image, home.finalCta.image].map((i) => photoKey(i?.src))
  );
  fallbackProducts.forEach((p) => p.featured && used.add(photoKey(p.image.url)));
  const fresh = items.filter((i) => !used.has(photoKey(i.image)));
  const rest = items.filter((i) => used.has(photoKey(i.image)));
  return [...fresh, ...rest].slice(0, COUNT);
}

export default function GalleryPreview() {
  const ref = useRef(null);
  const { data, loading } = useApiResource((config) => getGallery(undefined, config), fallbackGallery);
  useReveal(ref, [loading]);
  const { home } = useContent();
  const { gallery } = home;
  const items = pickFresh(data, home);

  return (
    <section ref={ref} aria-labelledby="gallery-title" className="relative bg-cream pb-16 md:pb-28">
      <div className="container-editorial">
        <div className="mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between">
          <SectionHeading id="gallery-title" eyebrow={gallery.eyebrow} title={gallery.title} />
          <div data-reveal="up">
            <Button to={gallery.cta.to} variant="outline-dark">{gallery.cta.label}</Button>
          </div>
        </div>
        <SwipeRow label="Gallery preview" className="md:grid-cols-4 md:gap-6">
          {items.map((item, i) => (
            <GalleryItem key={item.id || i} item={{ ...item, aspect: 'portrait' }} className="mb-0 md:mb-0" sizes="(min-width: 768px) 24vw, 82vw" />
          ))}
        </SwipeRow>
      </div>
    </section>
  );
}
