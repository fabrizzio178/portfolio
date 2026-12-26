import { Link } from 'react-router-dom';
import { ReviewRun } from '../components/ReviewRun';
import { projects } from '../data/projects';
import type { Project } from '../data/projects';
import { useTranslation } from '../i18n';

export function Projects() {
  const { language, t } = useTranslation();
  const [reviewAgent, fintechNova, ...others] = projects;

  return (
    <section id="projects" className="bg-surface">
      <div className="wrap py-16 md:py-28">
        <h2 className="section-title">{t.projects.title}</h2>

        <article className="mt-12 grid gap-x-14 gap-y-8 lg:grid-cols-[1fr_1.55fr] lg:items-center">
          <Summary project={reviewAgent} />
          <ReviewRun />
        </article>

        <article className="mt-20 grid gap-x-14 gap-y-8 md:mt-28 lg:grid-cols-[1.55fr_1fr] lg:items-center">
          <Link to={`/project/${fintechNova.id}`} tabIndex={-1} aria-hidden="true" className="order-last lg:order-first">
            <img
              src={fintechNova.images[0].src}
              alt=""
              width={1327}
              height={730}
              loading="lazy"
              className="h-auto w-full"
            />
          </Link>
          <Summary project={fintechNova} />
        </article>

        <h3 className="mt-20 text-2xl md:mt-28 md:text-3xl">{t.projects.more}</h3>
        <ul className="mt-6 border-t border-line">
          {others.map((project) => (
            <li key={project.id} className="border-b border-line">
              <Link
                to={`/project/${project.id}`}
                className="group grid gap-x-10 gap-y-4 py-7 sm:grid-cols-[12rem_1fr] sm:items-center"
              >
                <img
                  src={project.images[0].src}
                  alt=""
                  loading="lazy"
                  className="aspect-[16/10] w-full max-w-72 bg-page object-cover object-top"
                />
                <div className="max-w-[42rem]">
                  <h4 className="project-name text-xl md:text-2xl">{project.title[language]}</h4>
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

function Summary({ project }: { project: Project }) {
  const { language, t } = useTranslation();

  return (
    <div>
      <h3 className="text-3xl md:text-4xl">{project.title[language]}</h3>
      <p className="mt-4 text-lg">{project.shortDescription[language]}</p>
      <p className="mt-4 text-base text-soft">{project.technologies.slice(0, 5).join(', ')}</p>
      <p className="mt-6">
        <Link to={`/project/${project.id}`} className="link">
          {t.projects.open} {project.title[language]}
        </Link>
      </p>
    </div>
  );
}
