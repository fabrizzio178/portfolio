import { useEffect, useState } from 'react';
import { prefersStill, useInView } from '../hooks/useInView';
import { useTranslation } from '../i18n';

const STEPS = ['checks', 'images', 'test', 'approval', 'production'] as const;
const TEST = STEPS.indexOf('test');
const STEP_MS = 650;
const ROLLBACK_MS = 1500;

type Run = { fails: boolean; reached: number; rolledBack: boolean };

// The path of a deploy in the FinTech Nova pipeline. The failed run repeats
// what the team tested by forcing errors: test goes back to the previous
// version and production is never touched.
export function PipelineRun() {
  const { t } = useTranslation();
  const copy = t.pipeline;
  const [run, setRun] = useState<Run | null>(null);

  const start = (fails: boolean, still = prefersStill()) =>
    setRun(still ? { fails, reached: fails ? TEST : STEPS.length - 1, rolledBack: fails } : { fails, reached: 0, rolledBack: false });

  const root = useInView<HTMLDivElement>((still) => start(false, still));

  const last = run?.fails ? TEST : STEPS.length - 1;
  const arrived = run !== null && run.reached === last;
  const settled = arrived && (!run.fails || run.rolledBack);

  useEffect(() => {
    if (!run || settled) return;
    const timer = window.setTimeout(
      () => setRun(arrived ? { ...run, rolledBack: true } : { ...run, reached: run.reached + 1 }),
      arrived ? ROLLBACK_MS : STEP_MS,
    );
    return () => window.clearTimeout(timer);
  }, [run, arrived, settled]);

  const failed = arrived && run.fails;
  const outcome = !arrived ? null : !run.fails ? copy.done : run.rolledBack ? copy.back : copy.failing;
  const filled = run ? run.reached / (STEPS.length - 1) : 0;

  return (
    <div ref={root} className="rounded-xl bg-page p-5 sm:p-7">
      <p className="font-semibold">{copy.title}</p>

      <ol className="relative mt-5">
        <span aria-hidden="true" className="absolute top-4 bottom-11 sm:bottom-4 left-[5px] w-0.5 bg-raised" />
        <span
          aria-hidden="true"
          className={`pipeline-line absolute top-4 bottom-11 sm:bottom-4 left-[5px] w-0.5 origin-top ${failed ? 'bg-danger' : 'bg-accent'}`}
          style={{ transform: `scaleY(${filled})` }}
        />
        {STEPS.map((step, index) => {
          const [name, detail] = copy.steps[step];
          const reached = run !== null && index <= run.reached;
          const broke = failed && index === TEST;
          return (
            <li key={step} className="relative grid min-h-8 gap-x-4 py-1 pl-8 sm:grid-cols-[11rem_1fr]">
              <span
                aria-hidden="true"
                className={`absolute top-2.5 left-0 size-3 rounded-full ${broke ? 'bg-danger' : reached ? 'bg-accent' : 'bg-field'}`}
              />
              <span className={`font-semibold ${broke ? 'text-danger' : ''}`}>{name}</span>
              <span className="text-base text-soft">{detail}</span>
            </li>
          );
        })}
      </ol>

      <div className="mt-6 min-h-[13rem] border-t border-line pt-6 sm:min-h-[10rem]">
        <div aria-live="polite">
          <p className={`text-xl font-semibold ${failed ? (run.rolledBack ? 'text-warn' : 'text-danger') : arrived ? 'text-accent' : ''}`}>
            {outcome ? outcome[0] : copy.running}
          </p>
          {outcome && <p className="mt-1.5 max-w-[34rem] text-soft">{outcome[1]}</p>}
        </div>
        <button
          type="button"
          aria-disabled={!settled}
          onClick={() => settled && start(!run.fails)}
          className="btn mt-5 border border-field hover:border-ink hover:bg-raised aria-disabled:opacity-50"
        >
          {run?.fails ? copy.ok : copy.fail}
        </button>
      </div>
    </div>
  );
}
