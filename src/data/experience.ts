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
        es: 'Diseño, desarrollo y llevo a producción agentes de IA que automatizan procesos internos.',
        en: 'I design, build and ship AI agents that automate internal processes.',
      },
      {
        es: 'Desarrollo los servicios backend, las APIs y los servidores MCP que conectan a los agentes con los sistemas de la empresa, en AWS y Azure.',
        en: 'I build the backend services, APIs and MCP servers that connect those agents to the company’s systems, on AWS and Azure.',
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
        es: 'Automaticé un pipeline que procesa miles de documentos por mes. Antes se cargaban a mano.',
        en: 'I automated a pipeline that processes thousands of documents a month. They used to be uploaded by hand.',
      },
      {
        es: 'Desarrollé un servidor MCP con el que un agente asiste en la carga de facturas. Al migrar su búsqueda a Azure AI Search, las consultas pasaron a tardar unas 7 veces menos.',
        en: 'I built an MCP server that lets an agent assist with invoice intake. Moving its search to Azure AI Search made queries roughly 7 times faster.',
      },
      {
        es: 'Diseñé agentes y subagentes con LangGraph y Deep Agents, y servicios con Python y NestJS.',
        en: 'I designed agents and subagents with LangGraph and Deep Agents, and services with Python and NestJS.',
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
        es: 'En seis horas armamos una plataforma para bares de juegos de mesa. Lideré el backend, integré Gemini con respuestas en streaming y lo desplegué en Azure.',
        en: 'In six hours we built a platform for board game bars. I led the backend, integrated Gemini with streaming responses and deployed it on Azure.',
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
