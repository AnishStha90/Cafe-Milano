import { useRef } from 'react';
import useReveal from '../../../animations/useReveal.js';
import useApiResource from '../../../hooks/useApiResource.js';
import { getGallery } from '../../../services/contentService.js';
import { fallbackGallery } from '../../../data/fallbackContent.js';
import { useContent } from '../../../content/ContentContext.jsx';
import SectionHeading from '../../ui/SectionHeading.jsx';
import Button from '../../ui/Button.jsx';
import GalleryItem from '../../gallery/GalleryItem.jsx';
import Divider from '../../ui/Divider.jsx';

export default function GalleryPreview() {
  const ref = useRef(null);
  const { data, loading } = useApiResource((config) => getGallery(undefined, config), fallbackGallery);
  useReveal(ref, [loading]);
  const { gallery } = useContent().home;
  const items = data.slice(0, 7);

  return (
    <section ref={ref} aria-labelledby="gallery-title" className="relative bg-cream pb-20 md:pb-28 lg:pb-36">
      <Divider className="mb-20 md:mb-28" />
      <div className="container-editorial">
        <div className="mb-14 flex flex-col gap-8 md:mb-20 md:flex-row md:items-end md:justify-between">
          <SectionHeading id="gallery-title" eyebrow={gallery.eyebrow} title={gallery.title} />
          <div data-reveal="up">
            <Button to={gallery.cta.to} variant="outline-dark">{gallery.cta.label}</Button>
          </div>
        </div>
        <div data-reveal="stagger" className="columns-1 gap-5 sm:columns-2 md:gap-6 lg:columns-3">
          {items.map((item, i) => (
            <GalleryItem key={item.id || i} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
