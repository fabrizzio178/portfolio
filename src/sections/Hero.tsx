import photo from '../assets/profile/fabrizzio.jpg';
import { CV_URL } from '../data/links';
import { useTranslation } from '../i18n';

export function Hero() {
  const { language, t } = useTranslation();

  return (
    <section className="wrap grid items-center gap-10 py-12 md:grid-cols-[1fr_20rem] md:gap-16 md:py-20">
      <div>
        <h1 className="text-[clamp(2.25rem,1.4rem+3.6vw,4rem)]">{t.hero.title}</h1>
        <p className="mt-6 max-w-[36rem] text-xl leading-relaxed text-soft">{t.hero.text}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="btn bg-accent text-page hover:bg-accent-strong">
            {t.hero.projects}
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
        width={600}
        height={800}
        fetchPriority="high"
        className="aspect-[4/5] w-full max-w-80 object-cover object-[50%_80%]"
      />
    </section>
  );
}
