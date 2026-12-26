import { Link } from 'react-router-dom';
import { projects } from '../data/projects';
import { useTranslation } from '../i18n';

// The most recent work gets a large image; the rest is a compact list.
const LEAD_COUNT = 2;

export function Projects() {
  const { language, t } = useTranslation();

  return (
    <section id="projects" className="bg-surface">
      <div className="wrap py-16 md:py-24">
        <h2 className="text-3xl md:text-[2.625rem]">{t.projects.title}</h2>
        <p className="mt-4 max-w-[42rem] text-lg text-soft">{t.projects.text}</p>

        <ul className="mt-12 grid gap-x-10 gap-y-14 md:grid-cols-2">
          {projects.slice(0, LEAD_COUNT).map((project) => (
            <li key={project.id}>
              <Link to={`/project/${project.id}`} className="group block">
                <img
                  src={project.images[0].src}
                  alt=""
                  loading="lazy"
                  className="aspect-[16/9] w-full border border-line bg-page object-cover object-left-top"
                />
                <h3 className="mt-5 text-2xl underline decoration-transparent underline-offset-4 group-hover:text-accent group-hover:decoration-current">
                  {project.title[language]}
                </h3>
                <p className="mt-2">{project.shortDescription[language]}</p>
              </Link>
              <p className="mt-3 text-base text-soft">{project.technologies.slice(0, 5).join(', ')}</p>
            </li>
          ))}
        </ul>

        <ul className="mt-16 border-t border-line">
          {projects.slice(LEAD_COUNT).map((project) => (
            <li key={project.id} className="border-b border-line">
              <Link
                to={`/project/${project.id}`}
                className="group grid gap-x-10 gap-y-4 py-7 sm:grid-cols-[12rem_1fr] sm:items-center"
              >
                <img
                  src={project.images[0].src}
                  alt=""
                  loading="lazy"
                  className="aspect-[16/10] w-full max-w-72 border border-line bg-page object-cover object-top"
                />
                <div className="max-w-[42rem]">
                  <h3 className="text-xl underline decoration-transparent underline-offset-4 group-hover:text-accent group-hover:decoration-current">
                    {project.title[language]}
                  </h3>
                  <p className="mt-2">{project.shortDescription[language]}</p>
                  <p className="mt-2 text-base text-soft">{project.technologies.slice(0, 5).join(', ')}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
