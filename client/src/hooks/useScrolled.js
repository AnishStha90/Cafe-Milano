import { useEffect, useState } from 'react';

// How far (px) the page must keep moving in one direction before the navbar hides or reappears.
// Without this, tiny back-and-forth movements (trackpads, smooth-scroll easing, changing direction)
// make the header flicker in and out.
const DIRECTION_THRESHOLD = 24;
const HIDE_AFTER = 480;

/** Tracks whether the page has scrolled past `offset`, and whether the navbar should hide (scrolling down). */
export default function useScrolled(offset = 40) {
  const [state, setState] = useState({ scrolled: false, hidden: false });
  useEffect(() => {
    let anchorY = window.scrollY;
    let hidden = false;
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      const delta = y - anchorY;
      if (y <= HIDE_AFTER) {
        hidden = false;
        anchorY = y;
      } else if (delta > DIRECTION_THRESHOLD) {
        hidden = true;
        anchorY = y;
      } else if (delta < -DIRECTION_THRESHOLD) {
        hidden = false;
        anchorY = y;
      } else if ((hidden && delta > 0) || (!hidden && delta < 0)) {
        // Still moving the same way: keep the anchor at the furthest point reached.
        anchorY = y;
      }
      const scrolled = y > offset;
      setState((prev) => (prev.scrolled === scrolled && prev.hidden === hidden ? prev : { scrolled, hidden }));
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [offset]);
  return state;
}
