import { RefObject, useEffect, useState } from 'react';

/** True while the element intersects the viewport (plus rootMargin). */
export function useInView(ref: RefObject<Element | null>, { rootMargin = '0px' }: { rootMargin?: string } = {}): boolean {
  const [inView, setInView] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, rootMargin]);
  return inView;
}
