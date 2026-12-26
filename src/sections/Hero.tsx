import photo from '../assets/profile/fabrizzio-retrato.jpg';
import { CV_URL } from '../data/links';
import { useTranslation } from '../i18n';

export function Hero() {
  const { language, t } = useTranslation();

  return (
    <section className="wrap grid gap-x-16 gap-y-8 pt-10 pb-14 md:grid-cols-[1fr_15rem] md:py-20">
      {/* Archivo's width axis opens the name from condensed to expanded when the page loads. */}
      <h1 className="hero-name">
        <span className="block">Fabrizzio</span> <span className="block">Sana</span>
      </h1>
      <div>
        <p className="max-w-[34rem] text-[clamp(1.5rem,1.2rem+1.3vw,2.125rem)] leading-tight font-semibold text-balance text-accent">
          {t.hero.role}
        </p>
        <p className="mt-5 max-w-[36rem] text-lg text-soft md:text-xl md:leading-relaxed">{t.hero.text}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="btn bg-accent text-page hover:bg-accent-strong">
            {t.hero.projects}
          </a>
          <a href="#contact" className="btn border border-field hover:border-ink hover:bg-raised">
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
      <img
        src={photo}
        alt={t.hero.photoAlt}
        width={380}
        height={456}
        fetchPriority="high"
        className="order-first h-auto w-32 md:order-none md:col-start-2 md:row-span-2 md:row-start-1 md:w-full md:self-end"
      />
    </section>
  );
}
