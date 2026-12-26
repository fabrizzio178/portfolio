import { Reveal } from '../components/Reveal';
import { Tags } from '../components/Tags';
import { education, experience } from '../data/experience';
import { useTranslation } from '../i18n';

export function Experience() {
  const { language, t } = useTranslation();

  return (
    <section id="experience" className="border-t border-line">
      <div className="wrap py-16 md:py-24">
        <h2 className="section-title">{t.experience.title}</h2>
        {experience.map((workplace) => (
          <Reveal
            key={workplace.id}
            className="mt-12 grid gap-x-14 gap-y-8 border-t border-line pt-10 lg:grid-cols-[17rem_minmax(0,1fr)]"
          >
            <div className="lg:sticky lg:top-24 lg:self-start">
              <h3 className="text-2xl md:text-3xl">{workplace.name[language]}</h3>
              <p className="mt-2 text-soft">{workplace.detail[language]}</p>
            </div>

            {/* Roles in the same place share a line, so a promotion reads as one path. */}
            <ol>
              {workplace.roles.map((role, index) => (
                <li key={role.id} className="relative pb-14 pl-8 last:pb-0">
                  <span
                    aria-hidden="true"
                    className={`absolute top-2 left-0 size-3 rounded-full ${index === 0 ? 'bg-accent' : 'bg-field'}`}
                  />
                  {index < workplace.roles.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="path-line absolute top-7 -bottom-1 left-[5px] w-0.5 bg-accent/50"
                    />
                  )}
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <h4 className="text-xl md:text-2xl">{role.title[language]}</h4>
                    <p className="text-base text-soft tabular-nums">{role.period[language]}</p>
                  </div>
                  {role.summary && <p className="mt-3 text-lg">{role.summary[language]}</p>}
                  {role.highlights && (
                    <ul className="mt-4 max-w-[42rem] list-disc space-y-2 pl-5 text-ink/85 marker:text-accent">
                      {role.highlights.map((item) => (
                        <li key={item.es}>
                          <Highlight text={item[language]} />
                        </li>
                      ))}
                    </ul>
                  )}
                  {role.skills && <Tags items={role.skills} />}
                </li>
              ))}
            </ol>
          </Reveal>
        ))}

        <Reveal className="mt-12 border-t border-line pt-10">
          <h3 className="text-2xl md:text-3xl">{t.experience.education}</h3>
          <ul className="mt-8 grid gap-5 md:grid-cols-2">
            {education.map((entry) => (
              <li key={entry.id} className="rounded-xl border border-line bg-surface p-6">
                <h4 className="text-xl">{entry.title[language]}</h4>
                <p className="mt-2 text-accent">{entry.period[language]}</p>
                <p className="mt-3 text-soft">{entry.detail[language]}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

function Highlight({ text }: { text: string }) {
  return text.split('**').map((part, index) =>
    index % 2 ? (
      <strong key={part} className="font-bold text-ink">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}
