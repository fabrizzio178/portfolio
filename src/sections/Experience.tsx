import { experience } from '../data/experience';
import { useTranslation } from '../i18n';

export function Experience() {
  const { language, t } = useTranslation();

  return (
    <section id="experience" className="border-t border-line">
      <div className="wrap py-16 md:py-24">
      <h2 className="section-title">{t.experience.title}</h2>
      <ol className="mt-10 space-y-12">
        {experience.map((entry) => (
          <li key={entry.id} className="grid gap-x-10 gap-y-2 md:grid-cols-[14rem_1fr]">
            <p className="text-soft md:pt-0.5">{entry.period[language]}</p>
            <div className="max-w-[42rem]">
              <h3 className="text-2xl">{entry.role[language]}</h3>
              <p className="mt-1 font-medium text-accent">{entry.place[language]}</p>
              <ul className="mt-3 space-y-2">
                {entry.highlights.map((item) => (
                  <li key={item.es}>{item[language]}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
      </div>
    </section>
  );
}
