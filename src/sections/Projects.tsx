import { Link } from 'react-router-dom';
import { PipelineRun } from '../components/PipelineRun';
import { Reveal } from '../components/Reveal';
import { ReviewRun } from '../components/ReviewRun';
import { Tags } from '../components/Tags';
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

        <Reveal className="mt-12 grid gap-x-14 gap-y-6 lg:grid-cols-[1fr_1.55fr] lg:items-center">
          <Summary project={reviewAgent} />
          <ReviewRun />
        </Reveal>

        <Reveal className="mt-20 grid gap-x-14 gap-y-8 md:mt-28 lg:grid-cols-[1.55fr_1fr] lg:items-center">
          <Summary project={fintechNova} />
          <div className="min-w-0 lg:order-first">
            <PipelineRun />
          </div>
        </Reveal>

        <h3 className="mt-20 text-2xl md:mt-28 md:text-3xl">{t.projects.more}</h3>
        <ul className="mt-6 border-t border-line">
          {others.map((project) => (
            <li key={project.id} className="border-b border-line">
              <Reveal>
                <Link
                  to={`/project/${project.id}`}
                  className="group grid gap-x-10 gap-y-4 py-7 sm:grid-cols-[12rem_1fr] sm:items-center"
                >
                  <span className="block w-full max-w-72 overflow-hidden rounded-lg">
                    <img
                      src={project.images[0].src}
                      alt=""
                      loading="lazy"
                      className="project-shot aspect-[16/10] w-full bg-page object-cover object-top"
                    />
                  </span>
                  <div className="max-w-[42rem]">
                    <h4 className="project-name text-xl md:text-2xl">{project.title[language]}</h4>
                    <p className="mt-2">{project.shortDescription[language]}</p>
                    <p className="mt-2 text-base text-soft">
                      {project.technologies
                        .slice(0, 5)
                        .map((item) => (typeof item === 'string' ? item : item[language]))
                        .join(', ')}
                    </p>
                  </div>
                </Link>
              </Reveal>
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
      <Tags items={project.technologies.slice(0, 3)} />
      <p className="mt-6">
        <Link
          to={`/project/${project.id}`}
          aria-label={`${t.projects.open}: ${project.title[language]}`}
          className="link"
        >
          {t.projects.open}
        </Link>
      </p>
    </div>
  );
}
