import { motion, useAnimationFrame, useMotionValue, useTransform, wrap } from 'motion/react';
import useReducedMotion from '../../hooks/useReducedMotion.js';
import cn from '../../utils/cn.js';

// Enough copies that the band stays full on wide screens even with short keyword lists.
const COPIES = 6;
// Converts baseVelocity to a comfortable pace relative to the (wide) track.
const SPEED = 0.1;

/**
 * Bold keyword band that drifts at a steady pace in one direction and loops seamlessly.
 * The track is sized to its content (w-max) and holds identical copies of the row, so moving it
 * by exactly one copy (100 / COPIES %) lands on an identical frame: the loop has no visible jump.
 * Reduced motion: renders as a static line.
 */
export default function Ticker({ items, baseVelocity = -2.2, className, tone = 'red' }) {
  const reduced = useReducedMotion();
  const baseX = useMotionValue(0);
  const step = 100 / COPIES;
  const x = useTransform(baseX, (v) => `${wrap(-step, 0, v)}%`);

  useAnimationFrame((_t, delta) => {
    if (reduced) return;
    // Cap delta so a backgrounded tab doesn't make the band leap when it comes back.
    baseX.set(baseX.get() + baseVelocity * SPEED * (Math.min(delta, 50) / 1000));
  });

  if (!items?.length) return null;

  const row = (copy) => (
    <span key={copy} className="flex shrink-0 items-center">
      {items.map((item, i) => (
        <span key={i} className="flex items-center">
          <span className={cn(i % 2 === 1 && 'italic-accent normal-case')}>{item}</span>
          <svg viewBox="0 0 40 56" className="mx-6 h-[0.55em] w-[0.4em] shrink-0 opacity-80 md:mx-10" aria-hidden="true">
            <ellipse cx="20" cy="28" rx="17" ry="25" fill="currentColor" />
          </svg>
        </span>
      ))}
    </span>
  );

  return (
    <div
      aria-hidden="true"
      className={cn(
        'relative overflow-hidden whitespace-nowrap py-5 md:py-7',
        tone === 'red' ? 'bg-milano-red text-white' : tone === 'sand' ? 'bg-sand text-espresso' : 'bg-espresso text-cream',
        className
      )}
    >
      <motion.div
        style={{ x: reduced ? 0 : x }}
        className="flex w-max font-display text-[2rem] font-medium uppercase leading-none tracking-tight will-change-transform md:text-[3.25rem]"
      >
        {Array.from({ length: COPIES }, (_, i) => row(i))}
      </motion.div>
    </div>
  );
}
