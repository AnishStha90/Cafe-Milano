import { useRef } from 'react';
import { motion, useAnimationFrame, useMotionValue, useScroll, useSpring, useTransform, useVelocity, wrap } from 'motion/react';
import useReducedMotion from '../../hooks/useReducedMotion.js';
import cn from '../../utils/cn.js';

/**
 * Bold keyword band. Drifts gently and speeds up / reverses with scroll velocity.
 * Reduced motion: renders as a static line.
 */
export default function Ticker({ items, baseVelocity = -2.2, className, tone = 'red' }) {
  const reduced = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(velocity, [0, 1000], [0, 5], { clamp: false });
  const x = useTransform(baseX, (v) => `${wrap(-25, -50, v)}%`);
  const direction = useRef(1);

  useAnimationFrame((_t, delta) => {
    if (reduced) return;
    let move = direction.current * baseVelocity * (delta / 1000);
    if (factor.get() < 0) direction.current = -1;
    else if (factor.get() > 0) direction.current = 1;
    move += direction.current * move * factor.get();
    baseX.set(baseX.get() + move);
  });

  if (!items?.length) return null;

  const row = (
    <span className="flex shrink-0 items-center">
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
      <motion.div style={{ x: reduced ? 0 : x }} className="flex font-display text-[2rem] font-medium uppercase leading-none tracking-tight md:text-[3.25rem]">
        {row}
        {row}
        {row}
        {row}
      </motion.div>
    </div>
  );
}
