import { useRef } from 'react';
import { Bean, Flame, Leaf, Mountain } from 'lucide-react';
import useReveal from '../../../animations/useReveal.js';
import SectionHeading from '../../ui/SectionHeading.jsx';
import Img from '../../ui/Img.jsx';
import { useContent } from '../../../content/ContentContext.jsx';
import { imageProps } from '../../../content/utils.js';

const ICONS = { bean: Bean, leaf: Leaf, flame: Flame, mountain: Mountain };

export default function WhyChoose() {
  const ref = useRef(null);
  useReveal(ref);
  const { why } = useContent().home;

  return (
    <section ref={ref} aria-labelledby="why-title" className="section-pad relative bg-cream">
      <div className="container-editorial grid gap-10 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeading id="why-title" eyebrow={why.eyebrow} title={why.title} titleClassName="max-w-[12ch]" />
            <div data-reveal="photo" className="media-frame mt-10 aspect-[5/4] lg:aspect-[4/3]">
              <div data-parallax="0.05" className="absolute inset-x-0 -top-[10%] h-[120%] w-full">
                <Img {...imageProps(why.image)} sizes="(min-width: 1024px) 38vw, 90vw" className="h-full w-full object-cover" />
              </div>
            </div>
          </div>
        </div>

        <ol data-reveal="features" className="grid self-end sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
          {why.items.map((item, i) => {
            const Icon = ICONS[item.icon] || Bean;
            return (
              <li key={i} className="group relative border-t border-espresso/12 py-6 sm:px-8 sm:py-10 sm:odd:pl-0 sm:even:border-l sm:even:pr-0 lg:py-12">
                <span aria-hidden="true" className="absolute left-0 top-0 h-px w-full origin-left scale-x-0 bg-milano-red transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:scale-x-100 sm:group-even:left-8 sm:group-even:w-[calc(100%-2rem)]" />
                <div className="hidden items-start justify-between sm:flex">
                  <span data-feature-icon className="grid h-14 w-14 place-items-center rounded-full border border-coffee-brown/25 text-coffee-brown group-hover:border-milano-red group-hover:bg-milano-red group-hover:text-white">
                    <Icon aria-hidden="true" className="h-6 w-6" strokeWidth={1.4} />
                  </span>
                  <span aria-hidden="true" className="font-display text-5xl italic leading-none text-sand group-hover:text-milano-red">0{i + 1}</span>
                </div>
                <h3 className="flex items-center gap-4 font-display text-[1.45rem] leading-tight text-espresso sm:mt-8">
                  <Icon aria-hidden="true" className="h-6 w-6 shrink-0 text-coffee-brown sm:hidden" strokeWidth={1.4} />
                  {item.title}
                </h3>
                <p className="mt-3 text-[0.95rem] sm:mt-4 leading-relaxed text-muted-strong">{item.text}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
