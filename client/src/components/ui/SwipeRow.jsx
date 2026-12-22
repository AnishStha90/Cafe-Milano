import { Children, useEffect, useRef, useState } from 'react';
import cn from '../../utils/cn.js';

/**
 * Swipeable row on phones (native scrolling with snap points and position dots).
 * From `md` up it becomes whatever grid `className` describes.
 */
export default function SwipeRow({ children, label, className, itemClassName, dark = false }) {
  const ref = useRef(null);
  const [active, setActive] = useState(0);
  const items = Children.toArray(children);

  useEffect(() => {
    const row = ref.current;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive([...row.children].indexOf(e.target))),
      { root: row, threshold: 0.6 }
    );
    [...row.children].forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items.length]);

  const show = (i) => {
    const row = ref.current;
    row.scrollTo({ left: row.children[i].offsetLeft - row.children[0].offsetLeft, behavior: 'smooth' });
  };

  return (
    <>
      <ul
        ref={ref}
        aria-label={label}
        data-reveal="stagger"
        className={cn(
          'no-scrollbar relative -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 sm:-mx-8 sm:scroll-px-8 sm:px-8 md:mx-0 md:grid md:overflow-visible md:px-0',
          className
        )}
      >
        {items.map((child, i) => (
          <li key={child.key} className={cn('w-[82%] shrink-0 snap-start sm:w-[46%] md:w-auto', typeof itemClassName === 'function' ? itemClassName(i) : itemClassName)}>
            {child}
          </li>
        ))}
      </ul>
      {items.length > 1 && (
        <div className="mt-4 flex justify-center md:hidden">
          {items.map((child, i) => (
            <button key={child.key} type="button" onClick={() => show(i)} aria-label={`Show item ${i + 1} of ${items.length}`} aria-current={i === active} className="grid h-11 w-8 place-items-center">
              <span className={cn('h-2 w-2 rounded-full transition-[scale] duration-300', i === active ? 'scale-150 bg-milano-red' : dark ? 'bg-cream/30' : 'bg-espresso/25')} />
            </button>
          ))}
        </div>
      )}
    </>
  );
}
