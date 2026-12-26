import { education, experience } from '../data/experience';
import { useTranslation } from '../i18n';

export function Experience() {
  const { language, t } = useTranslation();

  return (
    <section id="experience" className="wrap py-16 md:py-24">
      <h2 className="text-3xl md:text-[2.625rem]">{t.experience.title}</h2>
      <ol className="mt-10 space-y-12">
        {experience.map((entry) => (
          <li key={entry.id} className="grid gap-x-10 gap-y-2 md:grid-cols-[14rem_1fr]">
            <p className="text-soft md:pt-0.5">{entry.period[language]}</p>
            <div className="max-w-[42rem]">
              <h3 className="text-xl">{entry.role[language]}</h3>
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

      <h2 className="mt-20 text-2xl md:text-3xl">{t.experience.education}</h2>
      <ul className="mt-8 space-y-8">
        {education.map((entry) => (
          <li key={entry.id} className="grid gap-x-10 gap-y-2 md:grid-cols-[14rem_1fr]">
            <p className="text-soft">{entry.period[language]}</p>
            <div className="max-w-[42rem]">
              <h3 className="text-xl">{entry.title[language]}</h3>
              <p className="mt-1">{entry.detail[language]}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
