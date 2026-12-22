import { useRef } from 'react';
import { gsap } from './gsap.js';
import useGsap from './useGsap.js';

/** Thin red line under the header that fills as the page is scrolled. */
export default function ScrollProgress() {
  const ref = useRef(null);
  useGsap(ref, (root) => {
    gsap.fromTo(root.firstChild, { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3, refreshPriority: -10 } });
  });
  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5">
      <span className="block h-full origin-left scale-x-0 bg-milano-red" />
    </div>
  );
}
