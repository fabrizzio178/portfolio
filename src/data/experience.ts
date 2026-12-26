import type { LocalizedString } from '../i18n';

export type Role = {
  id: string;
  title: LocalizedString;
  period: LocalizedString;
  summary: LocalizedString;
  highlights: LocalizedString[];
  technologies: string[];
};

export type Workplace = {
  id: string;
  name: LocalizedString;
  detail: LocalizedString;
  roles: Role[];
};

export type EducationEntry = {
  id: string;
  title: LocalizedString;
  period: LocalizedString;
  detail: LocalizedString;
};

export const experience: Workplace[] = [
  {
    id: 'naranja-x',
    name: {
      es: 'Naranja X',
      en: 'Naranja X',
    },
    detail: {
      es: 'Fintech argentina. Equipo de AI Automation.',
      en: 'Argentine fintech. AI Automation team.',
    },
    roles: [
      {
        id: 'engineer',
        title: {
          es: 'Software Engineer',
          en: 'Software Engineer',
        },
        period: {
          es: 'Desde diciembre de 2026',
          en: 'Since December 2026',
        },
        summary: {
          es: 'Quedé fijo después de la pasantía, a tiempo completo.',
          en: 'I stayed on full time after the internship.',
        },
        highlights: [
          {
            es: 'Diseño agentes de IA que automatizan procesos internos y los llevo a producción.',
            en: 'I design AI agents that automate internal processes and take them to production.',
          },
          {
            es: 'Desarrollo el backend, las APIs y los servidores MCP que los conectan con los sistemas de la empresa.',
            en: 'I build the backend, APIs and MCP servers that connect them to the company’s systems.',
          },
        ],
        technologies: ['Python', 'NestJS', 'MCP', 'AWS', 'Azure'],
      },
      {
        id: 'intern',
        title: {
          es: 'AI Automation Intern',
          en: 'AI Automation Intern',
        },
        period: {
          es: 'Junio a noviembre de 2026',
          en: 'June to November 2026',
        },
        summary: {
          es: 'Mi primer trabajo en sistemas.',
          en: 'My first job in software.',
        },
        highlights: [
          {
            es: 'Automaticé la carga de miles de documentos por mes, que antes se hacía a mano.',
            en: 'I automated the intake of thousands of documents a month, which used to be done by hand.',
          },
          {
            es: 'Hice un servidor MCP para que un agente ayude a cargar facturas. Las consultas pasaron a tardar unas 7 veces menos.',
            en: 'I built an MCP server that lets an agent help with invoice intake. Its queries now run roughly 7 times faster.',
          },
          {
            es: 'Desarrollé servicios de automatización en AWS y Azure.',
            en: 'I built automation services on AWS and Azure.',
          },
        ],
        technologies: ['Python', 'NestJS', 'Kafka', 'OCR', 'Azure AI Search', 'AWS'],
      },
    ],
  },
  {
    id: 'boardbite',
    name: {
      es: 'Hackathon de la UTN',
      en: 'UTN Hackathon',
    },
    detail: {
      es: 'Segundo puesto con BoardBite.',
      en: 'Second place with BoardBite.',
    },
    roles: [
      {
        id: 'boardbite-backend',
        title: {
          es: 'Desarrollador backend',
          en: 'Backend developer',
        },
        period: {
          es: 'Abril de 2026',
          en: 'April 2026',
        },
        summary: {
          es: 'En seis horas armamos una plataforma para bares de juegos de mesa.',
          en: 'In six hours we built a platform for board game bars.',
        },
        highlights: [
          {
            es: 'Lideré el desarrollo del backend.',
            en: 'I led the backend development.',
          },
          {
            es: 'Integré un modelo de lenguaje que va respondiendo en tiempo real.',
            en: 'I integrated a language model that streams its answers in real time.',
          },
          {
            es: 'La desplegué en Azure, con límites de uso para proteger la API y el modelo.',
            en: 'I deployed it on Azure, with usage limits to protect the API and the model.',
          },
        ],
        technologies: ['Node.js', 'PostgreSQL', 'Gemini', 'SSE', 'Azure App Service'],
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
