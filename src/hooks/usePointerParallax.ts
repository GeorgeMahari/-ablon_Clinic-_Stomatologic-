import { RefObject, useEffect } from 'react';

/**
 * Sets --px / --py (in px, range ±strength) on the element from the pointer position
 * over the window. Inactive on touch devices and with reduced motion. No React re-renders.
 */
export function usePointerParallax(ref: RefObject<HTMLElement | null>, strength = 12): void {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    let x = 0;
    let y = 0;
    const onMove = (e: PointerEvent) => {
      x = (e.clientX / innerWidth - 0.5) * 2;
      y = (e.clientY / innerHeight - 0.5) * 2;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const apply = () => {
      raf = 0;
      el.style.setProperty('--px', `${(x * strength).toFixed(2)}px`);
      el.style.setProperty('--py', `${(y * strength).toFixed(2)}px`);
    };
    addEventListener('pointermove', onMove, { passive: true });
    return () => {
      removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
    };
  }, [ref, strength]);
}
