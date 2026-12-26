import { useEffect, useRef, useState } from 'react';
import type { Shot } from '../data/projects';
import { useTranslation } from '../i18n';

export function Gallery({ shots }: { shots: Shot[] }) {
  const { language, t } = useTranslation();
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const current = active === null ? undefined : shots[active];

  // <dialog> handles focus, Escape and the background on its own.
  useEffect(() => {
    if (active !== null && !dialog.current?.open) dialog.current?.showModal();
  }, [active]);

  const move = (step: number) =>
    setActive((index) => (index === null ? null : (index + step + shots.length) % shots.length));

  return (
    <>
      <ul className={`grid gap-x-8 gap-y-10 ${shots.length > 1 ? 'md:grid-cols-2' : ''}`}>
        {shots.map((shot, index) => (
          <li key={shot.src} className={shot.wide ? 'md:col-span-2' : undefined}>
            <figure>
              <button
                type="button"
                aria-label={`${t.projectDetail.enlarge}: ${shot.caption[language]}`}
                onClick={() => setActive(index)}
                className="block w-full cursor-zoom-in overflow-hidden rounded-lg border border-line bg-surface hover:border-field"
              >
                <img
                  src={shot.src}
                  alt={shot.caption[language]}
                  loading="lazy"
                  className={`mx-auto w-full object-contain ${shot.wide ? '' : shots.length > 1 ? 'aspect-[16/9]' : 'max-h-[36rem]'}`}
                />
              </button>
              <figcaption className="mt-2.5 text-base text-soft">{shot.caption[language]}</figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label={t.projectDetail.gallery}
        onClose={() => setActive(null)}
        onClick={(event) => event.target === dialog.current && dialog.current.close()}
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight') move(1);
          if (event.key === 'ArrowLeft') move(-1);
        }}
        className="m-auto max-h-[96vh] w-[min(96vw,90rem)] max-w-none rounded-xl bg-surface p-0 text-ink backdrop:bg-page/90"
      >
        {current && (
          <div className="p-3 sm:p-5">
            <img
              src={current.src}
              alt={current.caption[language]}
              className="mx-auto max-h-[76vh] w-full object-contain"
            />
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
              <p className="max-w-[42rem] text-base">{current.caption[language]}</p>
              <div className="flex gap-2">
                {shots.length > 1 && (
                  <>
                    <button type="button" onClick={() => move(-1)} className="btn border border-field hover:bg-raised">
                      {t.projectDetail.previous}
                    </button>
                    <button type="button" onClick={() => move(1)} className="btn border border-field hover:bg-raised">
                      {t.projectDetail.next}
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => dialog.current?.close()}
                  className="btn bg-accent text-page hover:bg-accent-strong"
                >
                  {t.projectDetail.close}
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
