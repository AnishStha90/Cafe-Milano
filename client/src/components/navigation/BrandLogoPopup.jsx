import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Logo from '../ui/Logo.jsx';
import { TextLink } from '../ui/Button.jsx';
import { officialLogo } from '../../config/site.js';
import { useContent } from '../../content/ContentContext.jsx';
import useReducedMotion from '../../hooks/useReducedMotion.js';
import { ease } from '../../animations/variants.js';
import cn from '../../utils/cn.js';

const OPEN_DELAY = 120; // ms: ignores the pointer merely passing over the logo
const CLOSE_DELAY = 200; // ms: time to move from the logo onto the card

const poly = (points) => `polygon(${points.map(([x, y]) => `${(x / officialLogo.width) * 100}% ${(y / officialLogo.height) * 100}%`).join(', ')})`;

// The official 640×175 artwork cut along its empty space, so each part can move on its own.
// Once settled the parts line up into the untouched logo.
const LEFT_EDGE = [[60, 0], [61, 60], [80, 73], [83, 94], [72, 100], [72, 138], [80, 149], [92, 153]];
const RIGHT_EDGE = [[582, 0], [580, 60], [562, 73], [556, 94], [568, 100], [568, 138], [560, 149], [550, 153]];
const NAME_BASELINE = [[130, 75], [160, 71], [200, 67.5], [260, 65.5], [380, 65.5], [430, 68], [480, 72], [520, 76]];
const PARTS = {
  beansLeft: poly([[0, 0], ...LEFT_EDGE, [92, 175], [0, 175]]),
  beansRight: poly([[640, 0], ...RIGHT_EDGE, [550, 175], [640, 175]]),
  name: poly([[60, 0], [61, 60], [80, 77], ...NAME_BASELINE, [562, 77], [580, 60], [582, 0]]),
  arc: poly([[80, 77], ...NAME_BASELINE, [562, 77], [556, 94], [83, 94]]),
  banner: poly([[78, 94], [562, 94], [568, 100], [568, 138], [560, 149], [550, 153], [92, 153], [80, 149], [72, 138], [72, 100]]),
};

const spring = (delay, extra) => ({ type: 'spring', stiffness: 260, damping: 17, delay, ...extra });

const card = {
  hidden: { opacity: 0, y: -10, scale: 0.94 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 320, damping: 26 } },
  exit: { opacity: 0, y: -6, scale: 0.97, transition: { duration: 0.18, ease } },
};
const name = { hidden: { opacity: 0, y: '-14%', scale: 0.9 }, show: { opacity: 1, y: '0%', scale: 1, transition: spring(0.1) } };
const arc = { hidden: { opacity: 0, scaleX: 0 }, show: { opacity: 1, scaleX: 1, transition: { duration: 0.6, delay: 0.3, ease } } };
const banner = { hidden: { opacity: 0, scaleX: 0.5 }, show: { opacity: 1, scaleX: 1, transition: spring(0.36, { damping: 20 }) } };
const beans = (dir) => ({
  hidden: { opacity: 0, x: `${dir * 12}%`, rotate: dir * 18, scale: 0.6 },
  show: { opacity: 1, x: '0%', rotate: 0, scale: 1, transition: spring(0.5, { damping: 13 }) },
});
const rise = (delay) => ({ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, delay, ease } } });

function Part({ clip, origin, variants }) {
  return (
    <motion.img
      src={officialLogo.src}
      alt=""
      width={officialLogo.width}
      height={officialLogo.height}
      variants={variants}
      style={{ clipPath: clip, transformOrigin: origin }}
      className="absolute inset-0 h-full w-full"
    />
  );
}

/** The logo building itself up. An uploaded logo has an unknown shape, so it pops in as one piece. */
function AnimatedLogo({ custom }) {
  if (custom) {
    return (
      <motion.div variants={name}>
        <Logo link={false} />
      </motion.div>
    );
  }
  return (
    <div className="relative" style={{ aspectRatio: `${officialLogo.width} / ${officialLogo.height}` }}>
      <Part clip={PARTS.name} origin="50% 20%" variants={name} />
      <motion.div variants={arc} className="absolute inset-0 origin-left">
        <img src={officialLogo.src} alt="" style={{ clipPath: PARTS.arc }} className="absolute inset-0 h-full w-full" />
      </motion.div>
      <Part clip={PARTS.banner} origin="50% 70%" variants={banner} />
      <Part clip={PARTS.beansLeft} origin="7% 60%" variants={beans(1)} />
      <Part clip={PARTS.beansRight} origin="93% 60%" variants={beans(-1)} />
    </div>
  );
}

/**
 * Header logo with a brand card that opens on mouse hover or keyboard focus.
 * Touch taps go straight to the home page. All text comes from the admin-edited content.
 */
export default function BrandLogoPopup({ className, compact = false }) {
  const { general, footer, home } = useContent();
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  const timer = useRef(0);

  const schedule = (next, delay) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(next), delay);
  };
  const setNow = (next) => {
    window.clearTimeout(timer.current);
    setOpen(next);
  };

  useEffect(() => () => window.clearTimeout(timer.current), []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const links = [home.hero.primaryCta, home.hero.secondaryCta].filter((l) => l?.label && l?.to);

  return (
    <div
      className={cn('relative', className)}
      onPointerEnter={(e) => e.pointerType === 'mouse' && schedule(true, OPEN_DELAY)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && schedule(false, CLOSE_DELAY)}
      onFocus={(e) => e.target.matches(':focus-visible') && setNow(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setNow(false)}
      onClick={(e) => e.target.closest('a') && setNow(false)}
    >
      <Logo
        priority
        className={cn('origin-left transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]', open && !reduced ? (compact ? 'scale-[0.9]' : 'scale-[1.06]') : compact && 'scale-[0.85]')}
      />

      <AnimatePresence>
        {open && (
          // The top padding bridges the gap, so the pointer never leaves on its way to the card.
          <div key="brand-card" className="absolute left-0 top-full z-10 w-[min(360px,calc(100vw-2.5rem))] pt-4">
            <motion.div
              variants={card}
              initial={reduced ? false : 'hidden'}
              animate="show"
              exit={reduced ? undefined : 'exit'}
              className="relative origin-top-left border-t-2 border-milano-red bg-cream text-espresso shadow-[0_24px_60px_-12px_rgb(38_24_17/0.45)]"
            >
              <span aria-hidden="true" className="absolute -top-[7px] left-16 h-3 w-3 rotate-45 bg-milano-red" />
              <div aria-hidden="true" className="relative bg-white px-7 py-8">
                <AnimatedLogo custom={Boolean(general.logo?.src)} />
              </div>
              <div className="px-7 pb-6 pt-5">
                {footer.about && (
                  <motion.p variants={rise(0.45)} className="text-sm leading-relaxed text-muted-strong">
                    {footer.about}
                  </motion.p>
                )}
                {links.length > 0 && (
                  <motion.div variants={rise(0.55)} className="mt-5 flex flex-col items-start gap-3 border-t border-espresso/10 pt-5">
                    {links.map((l) => (
                      <TextLink key={l.to + l.label} to={l.to} className="text-[0.72rem]">{l.label}</TextLink>
                    ))}
                  </motion.div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
