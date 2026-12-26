import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from '../i18n';

type Phase = 'idle' | 'running' | 'waiting' | 'approved' | 'rejected';

// What each reviewer reported in the run published on pull request #1.
// The architecture agent ran out of quota there, and the review said so.
const REVIEWERS = [
  { id: 'lint', seconds: 0.9 },
  { id: 'security', seconds: 2.2 },
  { id: 'architecture', seconds: 1.5 },
] as const;

const RUN_MS = 2600;

export function ReviewRun() {
  const { t } = useTranslation();
  const root = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>('idle');
  const copy = t.run;

  // Starts when it scrolls into view. Skips to the pause for reduced motion.
  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        setPhase((current) => (current === 'idle' ? (still ? 'waiting' : 'running') : current));
      },
      { threshold: 0.35 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (phase !== 'running') return;
    const timer = window.setTimeout(() => setPhase('waiting'), RUN_MS);
    return () => window.clearTimeout(timer);
  }, [phase]);

  const decided = phase === 'approved' || phase === 'rejected';
  const stopped = phase === 'waiting' || decided;

  return (
    <div ref={root} data-phase={phase} className="run bg-page p-5 sm:p-7">
      <p className="font-semibold">{copy.pullRequest}</p>
      <p className="text-base text-soft">{copy.file}</p>

      <ul className="mt-6 grid gap-5 sm:grid-cols-3 sm:gap-4">
        {REVIEWERS.map(({ id, seconds }) => (
          <li key={id}>
            <span className="block h-1 overflow-hidden bg-raised">
              <span
                className={`run-bar block h-full ${id === 'architecture' ? 'bg-warn' : 'bg-accent'}`}
                style={{ '--run-time': `${seconds}s` } as React.CSSProperties}
              />
            </span>
            <p className="mt-2.5 font-semibold">{copy.reviewers[id].name}</p>
            <p className="run-result text-base text-soft" style={{ '--run-time': `${seconds}s` } as React.CSSProperties}>
              {copy.reviewers[id].result}
            </p>
          </li>
        ))}
      </ul>

      <div className="mt-7 min-h-[13.5rem] border-t border-line pt-6 sm:min-h-[11rem]">
        <div aria-live="polite">
          <p className={`text-xl font-semibold ${phase === 'waiting' ? 'text-warn' : phase === 'approved' ? 'text-accent' : ''}`}>
            {stopped ? copy[phase].title : copy.reviewing}
          </p>
          {stopped && <p className="mt-1.5 max-w-[34rem] text-soft">{copy[phase].text}</p>}
        </div>
        {phase === 'waiting' && (
          <div className="mt-5 flex flex-wrap gap-3">
            <button type="button" onClick={() => setPhase('approved')} className="btn bg-accent text-page hover:bg-accent-strong">
              {copy.approve}
            </button>
            <button type="button" onClick={() => setPhase('rejected')} className="btn border border-field hover:border-ink hover:bg-raised">
              {copy.reject}
            </button>
          </div>
        )}
        {decided && (
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
            <button
              type="button"
              autoFocus
              onClick={() => setPhase('waiting')}
              className="btn border border-field hover:border-ink hover:bg-raised"
            >
              {copy.again}
            </button>
            <Link to="/project/pr-review-agent" className="link">
              {copy.more}
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
