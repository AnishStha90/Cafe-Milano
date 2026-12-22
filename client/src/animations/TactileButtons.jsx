import { useEffect } from 'react';
import { gsap, MOTION_OK, POINTER_OK } from './gsap.js';
import { isPreview } from '../content/preview.js';

const SELECTOR = '[data-tactile]';
const LIFT = { y: -3, scale: 1.03, duration: 0.35, ease: 'power3.out', overwrite: 'auto' };
const REST = { x: 0, y: 0, scale: 1, duration: 0.7, ease: 'elastic.out(1, 0.45)', overwrite: 'auto' };
const PRESS = { y: 0, scale: 0.95, duration: 0.12, ease: 'power2.out', overwrite: 'auto' };
const PULL = 0.12; // how far a label leans towards the pointer, as a share of the distance

const label = (button) => button.querySelector('[data-tactile-label]');

/**
 * Makes every [data-tactile] button feel physical: it lifts under a mouse, its label leans towards
 * the pointer, and it presses in and springs back when clicked or tapped. One set of listeners
 * serves the whole site, so buttons that appear later work without any setup.
 */
export default function TactileButtons() {
  useEffect(() => {
    if (isPreview) return undefined;
    const mm = gsap.matchMedia();
    const find = (e) => (e.target instanceof Element ? e.target.closest(SELECTOR) : null);
    const settle = (button) => {
      gsap.to(button, REST);
      if (label(button)) gsap.to(label(button), REST);
    };

    mm.add(POINTER_OK, () => {
      const touched = new Set();
      let hovered = null;
      let pull = null;

      const leave = () => {
        if (hovered) settle(hovered);
        hovered = null;
        pull = null;
      };
      const over = (e) => {
        const button = e.pointerType === 'mouse' ? find(e) : null;
        if (button === hovered) return;
        leave();
        if (!button) return;
        hovered = button;
        touched.add(button);
        gsap.to(button, LIFT);
        const text = label(button);
        if (text) {
          gsap.killTweensOf(text);
          pull = { x: gsap.quickTo(text, 'x', { duration: 0.4, ease: 'power3' }), y: gsap.quickTo(text, 'y', { duration: 0.4, ease: 'power3' }), box: button.getBoundingClientRect() };
        }
      };
      const move = (e) => {
        if (!pull) return;
        const reach = (distance) => gsap.utils.clamp(-8, 8, distance * PULL);
        pull.x(reach(e.clientX - pull.box.left - pull.box.width / 2));
        pull.y(reach(e.clientY - pull.box.top - pull.box.height / 2));
      };

      document.addEventListener('pointerover', over);
      document.addEventListener('pointermove', move, { passive: true });
      document.documentElement.addEventListener('pointerleave', leave);
      return () => {
        document.removeEventListener('pointerover', over);
        document.removeEventListener('pointermove', move);
        document.documentElement.removeEventListener('pointerleave', leave);
        touched.forEach((button) => {
          const parts = [button, label(button)].filter(Boolean);
          gsap.killTweensOf(parts);
          gsap.set(parts, { clearProps: 'transform' });
        });
      };
    });

    mm.add(MOTION_OK, () => {
      let pressed = null;
      const down = (e) => {
        pressed = find(e);
        if (pressed) gsap.to(pressed, PRESS);
      };
      const up = () => {
        if (!pressed) return;
        const hovering = window.matchMedia(POINTER_OK).matches && pressed.matches(':hover');
        gsap.to(pressed, hovering ? { ...LIFT, duration: 0.6, ease: 'elastic.out(1, 0.4)' } : REST);
        pressed = null;
      };
      document.addEventListener('pointerdown', down);
      document.addEventListener('pointerup', up);
      document.addEventListener('pointercancel', up);
      return () => {
        document.removeEventListener('pointerdown', down);
        document.removeEventListener('pointerup', up);
        document.removeEventListener('pointercancel', up);
      };
    });

    return () => mm.revert();
  }, []);

  return null;
}
