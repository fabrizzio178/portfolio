import { useEffect, useState } from 'react';

// The id of the section that crosses the upper part of the screen, if any.
export function useCurrentSection(ids: readonly string[], page: string) {
  const [current, setCurrent] = useState<string>();

  useEffect(() => {
    const sections = ids.flatMap((id) => document.getElementById(id) ?? []);
    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        setCurrent(ids.find((id) => visible.has(id)));
      },
      { rootMargin: '-35% 0px -60% 0px' },
    );
    sections.forEach((section) => observer.observe(section));
    return () => {
      observer.disconnect();
      setCurrent(undefined);
    };
  }, [ids, page]);

  return current;
}
