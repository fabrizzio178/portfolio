import { Link, useParams } from 'react-router-dom';
import { AgentDemo } from '../components/AgentDemo';
import { Gallery } from '../components/Gallery';
import { projects } from '../data/projects';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useTranslation } from '../i18n';
import { NotFound } from './NotFound';

function videoEmbedUrl(url: string) {
  const id = new URL(url).searchParams.get('v');
  return id ? `https://www.youtube-nocookie.com/embed/${id}` : undefined;
}

function Prose({ text }: { text: string }) {
  return (
    <div className="mt-5 max-w-[42rem] space-y-5 text-lg">
      {text.split('\n\n').map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </div>
  );
}

export default function ProjectDetails() {
  const { id } = useParams();
  const { language, t } = useTranslation();
  const index = projects.findIndex((project) => project.id === id);
  const project = projects[index];
  useDocumentTitle(project ? `${project.title[language]} | Fabrizzio Sana` : undefined);

  if (!project) return <NotFound />;

  const next = projects[(index + 1) % projects.length];
  const embedUrl = project.videoUrl ? videoEmbedUrl(project.videoUrl) : undefined;

  return (
    <main id="main">
      <article>
        <header className="bg-surface">
          <div className="wrap py-10 md:py-16">
            <Link to="/#projects" className="link">
              {t.projectDetail.back}
            </Link>
            <h1 className="mt-6 text-[clamp(2.25rem,1.4rem+3vw,3.5rem)]">{project.title[language]}</h1>
            <p className="mt-5 max-w-[42rem] text-xl leading-relaxed text-soft">{project.shortDescription[language]}</p>
            <ul className="mt-7 flex flex-wrap items-center gap-3">
              {project.links.map((link, position) => (
                <li key={link.url}>
                  <a
                    href={link.url}
                    className={`btn ${position === 0 ? 'bg-accent text-page hover:bg-accent-strong' : 'border border-field bg-page hover:border-ink'}`}
                  >
                    {link.label[language]}
                  </a>
                </li>
              ))}
              {project.privateRepo && <li className="text-soft">{t.projectDetail.privateRepo}</li>}
            </ul>
          </div>
        </header>

        <div className="wrap space-y-16 py-14 md:py-20">
          {project.id === 'pr-review-agent' && <AgentDemo />}

          {embedUrl && (
            <iframe
              src={embedUrl}
              title={`${project.title[language]}, video`}
              loading="lazy"
              className="aspect-video w-full"
              allow="encrypted-media; picture-in-picture"
              allowFullScreen
            />
          )}

          <div className="grid gap-x-16 gap-y-12 grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_16rem]">
            <div className="space-y-14">
              <section>
                <h2 className="text-2xl md:text-3xl">{t.projectDetail.problem}</h2>
                <Prose text={project.problem[language]} />
              </section>
              <section>
                <h2 className="text-2xl md:text-3xl">{t.projectDetail.solution}</h2>
                <Prose text={project.solution[language]} />
              </section>
            </div>
            <aside>
              <h2 className="text-xl">{t.projectDetail.tech}</h2>
              <ul className="mt-4 columns-2 gap-6 text-soft lg:columns-1">
                {project.technologies.map((item) => {
                  const label = typeof item === 'string' ? item : item[language];
                  return (
                    <li key={label} className="break-inside-avoid py-1">
                      {label}
                    </li>
                  );
                })}
              </ul>
            </aside>
          </div>

          {project.architecture && (
            <section>
              <h2 className="text-2xl md:text-3xl">{t.projectDetail.architecture}</h2>
              <div className="mt-6 overflow-x-auto rounded-xl bg-surface" tabIndex={0}>
                <img
                  src={project.architecture[language]}
                  alt={project.architectureAlt?.[language] ?? t.projectDetail.architecture}
                  width={1100}
                  height={520}
                  className="h-auto w-full min-w-[52rem]"
                />
              </div>
            </section>
          )}

          <section>
            <h2 className="mb-6 text-2xl md:text-3xl">{t.projectDetail.gallery}</h2>
            <Gallery shots={project.images} />
          </section>

          <p className="border-t border-line pt-8 text-lg">
            {t.projectDetail.nextProject}:{' '}
            <Link to={`/project/${next.id}`} className="link">
              {next.title[language]}
            </Link>
          </p>
        </div>
      </article>
    </main>
  );
}
