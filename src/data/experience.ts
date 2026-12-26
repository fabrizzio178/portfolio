import type { LocalizedString } from '../i18n';

export type ExperienceEntry = {
  id: string;
  role: LocalizedString;
  place: LocalizedString;
  period: LocalizedString;
  highlights: LocalizedString[];
};

export type EducationEntry = {
  id: string;
  title: LocalizedString;
  period: LocalizedString;
  detail: LocalizedString;
};

export const experience: ExperienceEntry[] = [
  {
    id: 'naranjax-engineer',
    role: { es: 'Software Engineer', en: 'Software Engineer' },
    place: { es: 'Naranja X, equipo de AI & Automation', en: 'Naranja X, AI & Automation team' },
    period: { es: 'Desde diciembre de 2026', en: 'Since December 2026' },
    highlights: [
      {
        es: 'Trabajo en agentes de IA que ya están en producción y en el backend que los conecta con los sistemas internos.',
        en: 'I work on AI agents that are already in production and on the backend that connects them to internal systems.',
      },
    ],
  },
  {
    id: 'naranjax-intern',
    role: { es: 'AI Automation Intern', en: 'AI Automation Intern' },
    place: { es: 'Naranja X', en: 'Naranja X' },
    period: { es: 'Junio a noviembre de 2026', en: 'June to November 2026' },
    highlights: [
      {
        es: 'Entré como pasante, en mi primer trabajo en sistemas. Automaticé la carga de documentos que antes se hacía a mano y armé herramientas para que los agentes consulten datos internos.',
        en: 'I joined as an intern, in my first software job. I automated document intake that used to be done by hand and built tools that let agents look up internal data.',
      },
    ],
  },
  {
    id: 'boardbite-hackathon',
    role: { es: 'Hackathon de la UTN, segundo puesto', en: 'UTN Hackathon, second place' },
    place: { es: 'BoardBite', en: 'BoardBite' },
    period: { es: 'Abril de 2026', en: 'April 2026' },
    highlights: [
      {
        es: 'En seis horas armamos una plataforma para bares de juegos de mesa. Yo lideré el backend.',
        en: 'In six hours we built a platform for board game bars. I led the backend.',
      },
    ],
  },
];

export const education: EducationEntry[] = [
  {
    id: 'ingenieria',
    title: { es: 'Ingeniería en Sistemas de Información', en: 'Information Systems Engineering' },
    period: { es: '2023 a 2028 (en curso)', en: '2023 to 2028 (in progress)' },
    detail: { es: 'UTN, Facultad Regional Córdoba', en: 'Universidad Tecnológica Nacional (UTN), Córdoba' },
  },
  {
    id: 'analista',
    title: { es: 'Analista Universitario de Sistemas', en: 'University Systems Analyst degree' },
    period: { es: 'Título obtenido en 2026', en: 'Awarded in 2026' },
    detail: {
      es: 'UTN, Facultad Regional Córdoba. Tesis aprobada con 10: Domus, una plataforma de gestión inmobiliaria.',
      en: 'UTN, Córdoba. Thesis graded 10 out of 10: Domus, a property management platform.',
    },
  },
];

export const stack: { area: LocalizedString; items: string }[] = [
  {
    area: { es: 'Agentes', en: 'Agents' },
    items: 'LangGraph, LangChain, Deep Agents, MCP, LLM evals',
  },
  {
    area: { es: 'Backend', en: 'Backend' },
    items: 'Python, NestJS, Node.js, TypeScript, Java, Spring Boot, PostgreSQL',
  },
  {
    area: { es: 'Infraestructura', en: 'Infrastructure' },
    items: 'AWS, Azure, Docker, Terraform, GitHub Actions, GitLab CI, Linux',
  },
  {
    area: { es: 'Frontend', en: 'Frontend' },
    items: 'React',
  },
];
