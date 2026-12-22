import { Expand } from 'lucide-react';
import Img from '../ui/Img.jsx';
import cn from '../../utils/cn.js';
import { titleCase } from '../../utils/format.js';

const ASPECTS = { portrait: 'aspect-[4/5]', landscape: 'aspect-[4/3]', square: 'aspect-square' };

export default function GalleryItem({ item, onOpen, className, aspectClassName, sizes = '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw' }) {
  const Tag = onOpen ? 'button' : 'div';
  return (
    <figure className={cn('group relative mb-5 break-inside-avoid md:mb-6', className)}>
      <Tag
        {...(onOpen ? { type: 'button', onClick: onOpen, 'aria-label': `Open image: ${item.title}` } : {})}
        className="media-frame block w-full text-left"
      >
        <div data-photo className={aspectClassName || ASPECTS[item.aspect] || ASPECTS.portrait}>
          <Img
            src={item.image}
            alt={item.alt}
            sizes={sizes}
            className="h-full w-full object-cover transition-transform duration-[1.4s] ease-[var(--ease-editorial)] group-hover:scale-[1.06]"
          />
        </div>
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-espresso/0 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:none)]:opacity-70" />
        <figcaption className="absolute inset-x-0 bottom-0 flex translate-y-2 items-end justify-between gap-4 p-5 text-cream opacity-0 transition-[opacity,translate,scale] duration-700 ease-[var(--ease-editorial)] group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100">
          <span>
            <span className="eyebrow block text-[0.58rem] text-sand">{titleCase(item.category)}{item.isConceptual ? ' · Conceptual' : ''}</span>
            <span className="mt-1 block font-display text-lg leading-tight">{item.title}</span>
          </span>
          {onOpen && <Expand aria-hidden="true" className="h-4 w-4 shrink-0" />}
        </figcaption>
      </Tag>
    </figure>
  );
}
