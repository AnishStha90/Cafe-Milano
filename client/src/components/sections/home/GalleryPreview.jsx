import { useRef } from 'react';
import { gsap, PINNED_OK } from '../../../animations/gsap.js';
import useGsap from '../../../animations/useGsap.js';
import useReveal from '../../../animations/useReveal.js';
import useApiResource from '../../../hooks/useApiResource.js';
import { getGallery } from '../../../services/contentService.js';
import { fallbackGallery, fallbackProducts } from '../../../data/fallbackContent.js';
import { useContent } from '../../../content/ContentContext.jsx';
import SectionHeading from '../../ui/SectionHeading.jsx';
import Button from '../../ui/Button.jsx';
import SwipeRow from '../../ui/SwipeRow.jsx';
import GalleryItem from '../../gallery/GalleryItem.jsx';

const COUNT = 6;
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
  // Large screens: the gallery holds in place and the photos travel sideways as you scroll.
  useGsap(
    ref,
    (root) => {
      const scene = root.querySelector('[data-gallery-scene]');
      const track = root.querySelector('ul');
      // Lay the grid out as one long row. GSAP undoes this if the scene is removed or fails.
      gsap.set(track, { display: 'flex', width: 'max-content' });
      gsap.set(track.children, { width: '30vw' });
      gsap.set(track.querySelectorAll('[data-photo]'), { aspectRatio: 'auto', height: '56vh' });
      const distance = () => Math.max(0, track.scrollWidth - scene.clientWidth);
      if (!distance()) return;
      const travel = gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: { trigger: scene, start: 'top top', end: () => `+=${distance()}`, scrub: 0.6, pin: true, anticipatePin: 1, invalidateOnRefresh: true, refreshPriority: 1 },
      });
      track.querySelectorAll('[data-photo]').forEach((photo) => {
        gsap.set(photo, { scale: 1.18 });
        gsap.fromTo(photo, { xPercent: -7 }, { xPercent: 7, ease: 'none', scrollTrigger: { trigger: photo.closest('li'), containerAnimation: travel, start: 'left right', end: 'right left', scrub: true } });
      });
    },
    [loading],
    PINNED_OK
  );
  const { home } = useContent();
  const { gallery } = home;
  const items = pickFresh(data, home);

  return (
    <section ref={ref} aria-labelledby="gallery-title" className="relative overflow-hidden bg-cream">
      <div data-gallery-scene className="pb-16 md:pb-28 lg:flex lg:min-h-svh lg:flex-col lg:justify-center lg:pb-10 lg:pt-28">
        <div className="container-editorial w-full">
          <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between lg:mb-8">
            <SectionHeading id="gallery-title" eyebrow={gallery.eyebrow} title={gallery.title} size="display-md" />
            <div data-reveal="up">
              <Button to={gallery.cta.to} variant="outline-dark">{gallery.cta.label}</Button>
            </div>
          </div>
        </div>
        <div className="container-editorial w-full lg:max-w-none">
          <SwipeRow
            label="Gallery preview"
            className="md:grid-cols-3 md:gap-6"
          >
            {items.map((item, i) => (
              <GalleryItem key={item.id || i} item={item} aspectClassName="aspect-[4/5]" className="mb-0 md:mb-0" sizes="(min-width: 768px) 32vw, 82vw" />
            ))}
          </SwipeRow>
        </div>
      </div>
    </section>
  );
}
