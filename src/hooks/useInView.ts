import { useEffect, useRef } from 'react';

// Runs the callback the first time the element is on screen. `still` is true
// when the visitor asked for reduced motion.
export function useInView<T extends Element>(onEnter: (still: boolean) => void, threshold = 0.35) {
  const ref = useRef<T>(null);
  const callback = useRef(onEnter);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        callback.current(prefersStill());
      },
      { threshold },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold]);

  return ref;
}

export function prefersStill() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
