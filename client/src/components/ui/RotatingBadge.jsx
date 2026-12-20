import { useRef } from 'react';
import { gsap } from '../../animations/gsap.js';
import useGsap from '../../animations/useGsap.js';
import cn from '../../utils/cn.js';

/**
 * Circular brand seal: "100% Nepalese Coffee · Cafe Milano" set on a ring around a coffee bean.
 * Rotates slowly, and faster with scroll. Static for reduced-motion users.
 */
export default function RotatingBadge({ className, text = '100% Nepalese Coffee · Cafe Milano · ', to = '#introduction' }) {
  const ref = useRef(null);

  useGsap(ref, (root) => {
    const ring = root.querySelector('[data-ring]');
    const spin = gsap.to(ring, { rotate: 360, duration: 22, ease: 'none', repeat: -1, transformOrigin: '50% 50%' });
    gsap.to(ring, {
      rotate: '+=220',
      ease: 'none',
      scrollTrigger: { trigger: document.body, start: 'top top', end: '+=1200', scrub: 0.6 },
    });
    gsap.from(root, { scale: 0.4, opacity: 0, rotate: -90, duration: 1.6, delay: 1.6, ease: 'expo.out' });
    return () => spin.kill();
  });

  return (
    <a ref={ref} href={to} aria-label="Scroll to discover" className={cn('group relative block aspect-square', className)}>
      <svg data-ring viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <path id="badge-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text className="fill-cream font-ui text-[15px] font-bold uppercase" style={{ letterSpacing: '0.28em' }}>
          <textPath href="#badge-circle">{text}{text}</textPath>
        </text>
      </svg>
      <span className="absolute inset-[27%] grid place-items-center rounded-full bg-milano-red text-white shadow-[0_10px_40px_-10px_rgb(231_25_23/0.8)] transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:scale-110">
        <svg viewBox="0 0 40 56" className="h-[42%] w-[42%]" aria-hidden="true">
          <ellipse cx="20" cy="28" rx="17" ry="25" fill="currentColor" />
          <path d="M20 5c-6 8 6 15 0 23s6 15 0 23" fill="none" stroke="#E71917" strokeWidth="3.2" strokeLinecap="round" />
        </svg>
      </span>
    </a>
  );
}
