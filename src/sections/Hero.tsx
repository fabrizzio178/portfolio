import photo from '../assets/profile/fabrizzio-retrato.jpg';
import { CV_URL } from '../data/links';
import { useTranslation } from '../i18n';

export function Hero() {
  const { language, t } = useTranslation();

  return (
    <section className="wrap grid gap-x-14 gap-y-7 py-10 md:grid-cols-[minmax(0,1fr)_17rem] md:py-24">
      <div>
        {/* Archivo's width axis opens the name from condensed to expanded when the page loads. */}
        <h1 className="hero-name">Fabrizzio Sana</h1>
        <p className="mt-5 text-[clamp(1.375rem,1.1rem+1.1vw,1.875rem)] leading-tight font-semibold text-balance text-accent">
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
      {/* On desktop the photo takes the height of the text, so both edges line up. */}
      <div className="relative order-first w-28 md:order-none md:w-auto">
        <img
          src={photo}
          alt={t.hero.photoAlt}
          width={380}
          height={456}
          fetchPriority="high"
          className="h-auto w-full md:absolute md:inset-0 md:h-full md:object-cover md:object-top"
        />
      </div>
    </section>
  );
}
