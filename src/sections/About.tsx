import { Reveal } from '../components/Reveal';
import { stack } from '../data/experience';
import { useTranslation } from '../i18n';

export function About() {
  const { language, t } = useTranslation();

  return (
    <section id="about" className="wrap grid gap-x-16 gap-y-12 py-16 md:py-24 lg:grid-cols-[1.2fr_1fr]">
      <Reveal>
        <h2 className="section-title">{t.about.title}</h2>
        <div className="mt-8 max-w-[38rem] space-y-5 text-lg">
          <p>{t.about.p1}</p>
          <p>{t.about.p2}</p>
          <p>{t.about.p3}</p>
          <p>{t.about.p4}</p>
        </div>
      </Reveal>
      <Reveal delay={120}>
        <h3 className="text-2xl lg:mt-3">{t.about.stack}</h3>
        <dl className="mt-6">
          {stack.map((group) => (
            <div key={group.area.es} className="border-t border-line py-4">
              <dt className="font-semibold">{group.area[language]}</dt>
              <dd className="mt-1 text-soft">{group.items}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
