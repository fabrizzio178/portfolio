import { useState } from 'react';
import type { ReactNode } from 'react';
import { useInView } from '../hooks/useInView';

type RevealProps = { children: ReactNode; className?: string; delay?: number };

// Brings its content in the first time it scrolls into view. The motion lives
// in index.css and is off for visitors who ask for reduced motion.
export function Reveal({ children, className = '', delay = 0 }: RevealProps) {
  const [shown, setShown] = useState(false);
  const ref = useInView<HTMLDivElement>(() => setShown(true), 0.12);

  return (
    <div ref={ref} data-shown={shown} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}
