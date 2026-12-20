import { useRef } from 'react';
import { gsap } from '../../animations/gsap.js';
import useGsap from '../../animations/useGsap.js';
import cn from '../../utils/cn.js';

function Bean({ className, style }) {
  return (
    <svg viewBox="0 0 40 56" className={className} style={style} aria-hidden="true">
      <ellipse cx="20" cy="28" rx="17" ry="25" fill="currentColor" />
      <path d="M20 5c-6 8 6 15 0 23s6 15 0 23" fill="none" stroke="rgb(0 0 0 / .35)" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

const PRESETS = {
  default: [
    { top: '12%', left: '6%', size: 26, rotate: -24, depth: 0.6 },
    { top: '68%', left: '3%', size: 18, rotate: 32, depth: 0.35 },
    { top: '22%', right: '7%', size: 22, rotate: 18, depth: 0.5 },
    { top: '78%', right: '10%', size: 30, rotate: -40, depth: 0.8 },
  ],
  sparse: [
    { top: '18%', right: '6%', size: 24, rotate: 22, depth: 0.5 },
    { bottom: '14%', left: '5%', size: 18, rotate: -30, depth: 0.35 },
  ],
};

/**
 * Subtle floating coffee beans for selected sections only.
 * Movement is slow, scroll-linked and disabled for reduced-motion users.
 */
export default function FloatingBeans({ preset = 'default', className, tone = 'text-coffee-brown/25' }) {
  const ref = useRef(null);
  const beans = PRESETS[preset] || PRESETS.default;

  useGsap(ref, (root) => {
    root.querySelectorAll('[data-bean]').forEach((el) => {
      const depth = Number(el.dataset.depth);
      gsap.to(el, {
        yPercent: -120 * depth,
        rotate: `+=${40 * depth}`,
        ease: 'none',
        scrollTrigger: { trigger: root.parentElement, start: 'top bottom', end: 'bottom top', scrub: 1.2 },
      });
      gsap.to(el.firstChild, { y: 10 * depth + 4, duration: 3 + depth * 2, ease: 'sine.inOut', yoyo: true, repeat: -1 });
    });
  });

  return (
    <div ref={ref} aria-hidden="true" className={cn('pointer-events-none absolute inset-0 hidden overflow-hidden md:block', tone, className)}>
      {beans.map((b, i) => (
        <span key={i} data-bean data-depth={b.depth} className="absolute block" style={{ top: b.top, left: b.left, right: b.right, bottom: b.bottom, rotate: `${b.rotate}deg` }}>
          <Bean className="block" style={{ width: b.size, height: b.size * 1.4 }} />
        </span>
      ))}
    </div>
  );
}
