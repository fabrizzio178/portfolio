import photo from '../assets/profile/fabrizzio.jpg';
import { CV_URL } from '../data/links';
import { useTranslation } from '../i18n';

export function Hero() {
  const { language, t } = useTranslation();
  const greeting = `${t.hero.greeting} `;

  return (
    <section className="relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden">
      <div aria-hidden="true" className="hero-glow" />
      <div className="wrap relative flex flex-col-reverse items-start gap-10 py-14 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
        <div className="max-w-[47.5rem]">
          <p className="enter inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-4 py-2 text-base text-soft">
            <svg
              viewBox="0 0 24 24"
              className="size-4 text-accent"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.25"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m4 17 6-6-6-6M12 19h8" />
            </svg>
            <span className="typed" style={{ '--chars': greeting.length + t.hero.name.length } as React.CSSProperties}>
              {greeting}
              <strong className="font-semibold text-ink">{t.hero.name}</strong>
            </span>
          </p>
          <h1 className="enter hero-title mt-6">{t.hero.role}</h1>
          <p className="enter mt-5 text-xl font-medium text-accent sm:text-2xl">{t.hero.tagline}</p>
          <p className="enter mt-6 max-w-[40rem] text-lg leading-relaxed text-soft">{t.hero.text}</p>
          <p className="enter mt-4 flex items-center gap-2.5 text-base text-soft">
            <span aria-hidden="true" className="pulse size-2 shrink-0 rounded-full bg-accent" />
            {t.hero.current}
          </p>
          <div className="enter mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn group/go gap-2 bg-accent text-page hover:bg-accent-strong">
              {t.hero.projects}
              <svg
                viewBox="0 0 24 24"
                className="size-4 transition-transform group-hover/go:translate-y-0.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.25"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 5v14M6 13l6 6 6-6" />
              </svg>
            </a>
            <a href="#contact" className="btn bg-raised hover:bg-line">
              {t.hero.contact}
            </a>
            <a
              href={CV_URL[language]}
              target="_blank"
              rel="noreferrer"
              className="btn border border-field hover:border-ink hover:bg-raised"
            >
              {t.hero.cv}
            </a>
          </div>
        </div>
        <div className="enter-photo relative shrink-0">
          <div aria-hidden="true" className="absolute inset-0 rounded-2xl bg-accent/20 blur-2xl" />
          <img
            src={photo}
            alt={t.hero.photoAlt}
            width={600}
            height={800}
            fetchPriority="high"
            className="relative size-40 rounded-2xl border-2 border-accent/40 object-cover object-[50%_78%] sm:size-52 lg:size-64"
          />
        </div>
      </div>
    </section>
  );
}
