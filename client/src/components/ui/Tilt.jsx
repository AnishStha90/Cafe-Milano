import { useRef } from 'react';
import { gsap, POINTER_OK } from '../../animations/gsap.js';
import useGsap from '../../animations/useGsap.js';

/** Gentle 3D tilt that follows the pointer (mouse and trackpad only). */
export default function Tilt({ children, className, max = 7 }) {
  const ref = useRef(null);

  useGsap(
    ref,
    (root) => {
      gsap.set(root, { transformPerspective: 1000 });
      const rotateX = gsap.quickTo(root, 'rotationX', { duration: 0.6, ease: 'power3' });
      const rotateY = gsap.quickTo(root, 'rotationY', { duration: 0.6, ease: 'power3' });
      const move = (e) => {
        const box = root.getBoundingClientRect();
        rotateX(max - ((e.clientY - box.top) / box.height) * max * 2);
        rotateY(((e.clientX - box.left) / box.width) * max * 2 - max);
      };
      const leave = () => {
        rotateX(0);
        rotateY(0);
      };
      root.addEventListener('pointermove', move, { passive: true });
      root.addEventListener('pointerleave', leave);
      return () => {
        root.removeEventListener('pointermove', move);
        root.removeEventListener('pointerleave', leave);
      };
    },
    [max],
    POINTER_OK
  );

  return <div ref={ref} className={className}>{children}</div>;
}
