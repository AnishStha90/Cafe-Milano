import { useRef } from 'react';
import { gsap } from '../../animations/gsap.js';
import useGsap from '../../animations/useGsap.js';
import SplitWords from '../../animations/SplitWords.jsx';
import Img from '../ui/Img.jsx';
import { Eyebrow } from '../ui/SectionHeading.jsx';
import cn from '../../utils/cn.js';

/**
 * Shared hero for secondary pages.
 *  variant="image" → dark, full-bleed photograph (navbar sits transparent above it)
 *  variant="plain" → warm cream editorial header
 */
export default function PageHero({ eyebrow, title, description, image, variant = 'image', badge, children, imageLabel }) {
  const ref = useRef(null);
  const dark = variant === 'image';

  useGsap(ref, (root) => {
    const tl = gsap.timeline();
    if (dark) tl.fromTo('[data-ph-media]', { scale: 1.25 }, { scale: 1.05, duration: 2.4, ease: 'expo.out' }, 0);
    tl.from('[data-ph-eyebrow]', { y: 16, opacity: 0, duration: 0.9 }, 0.2)
      .from(root.querySelectorAll('h1 .word-inner'), { yPercent: 115, duration: 1.2, stagger: 0.06 }, 0.3)
      .from('[data-ph-copy] > *', { y: 24, opacity: 0, duration: 1, stagger: 0.1 }, 0.7);
    if (dark) {
      gsap.to('[data-ph-content]', { yPercent: -22, opacity: 0, ease: 'none', scrollTrigger: { trigger: root, start: '25% top', end: 'bottom top', scrub: true } });
      gsap.to('[data-ph-media]', { yPercent: 10, ease: 'none', scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true } });
    }
  });

  return (
    <section
      ref={ref}
      className={cn(
        'relative isolate overflow-hidden',
        dark ? 'flex min-h-[560px] items-end bg-espresso text-cream h-[82svh] max-h-[880px]' : 'bg-cream pb-16 pt-36 md:pb-20 md:pt-44'
      )}
    >
      {dark && image && (
        <>
          <div className="absolute inset-0 -z-20 overflow-hidden">
            <div data-ph-media className="h-full w-full" style={{ transform: 'scale(1.05)' }}>
              <Img {...image} sizes="100vw" priority className="h-full w-full object-cover" />
            </div>
          </div>
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-espresso via-espresso/55 to-espresso/25" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-coffee-brown/15 mix-blend-multiply" />
          {imageLabel && (
            <span className="absolute right-5 top-28 bg-espresso/60 px-3 py-1.5 font-ui text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-sand backdrop-blur-sm sm:right-8">
              {imageLabel}
            </span>
          )}
        </>
      )}

      <div data-ph-content className={cn('container-editorial relative', dark && 'pb-16 pt-32 md:pb-20')}>
        <div data-ph-eyebrow className="mb-7 flex flex-wrap items-center gap-4">
          <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
          {badge}
        </div>
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <SplitWords
            as="h1"
            parts={title}
            className={cn('display-xl lg:col-span-8', dark ? 'text-cream text-shadow-soft' : 'text-espresso')}
            accentClassName={cn('italic-accent', dark ? 'text-sand' : 'text-coffee-brown')}
          />
          {(description || children) && (
            <div data-ph-copy className="lg:col-span-4 lg:pb-2">
              {description && <p className={cn('lead', dark ? 'text-cream/80' : 'text-muted-strong')}>{description}</p>}
              {children}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
