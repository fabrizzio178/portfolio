# Portfolio de Fabrizzio Sana

Mi sitio personal: https://portfolio-fabrizzio.vercel.app

Está hecho con React, TypeScript, Vite y Tailwind CSS, en español y en inglés.

## Correrlo en local

Hace falta Node 20.19 o superior.

```bash
npm install
npm run dev
```

El formulario de contacto usa [Web3Forms](https://web3forms.com). Para probarlo, crear un archivo `.env` con la clave:

```
VITE_FORM_ACCESS_KEY=...
```

## Dónde está cada cosa

| Qué | Dónde |
|---|---|
| Proyectos | `src/data/projects.ts` |
| Experiencia, estudios y tecnologías | `src/data/experience.ts` |
| Links y CV | `src/data/links.ts` y `public/` |
| Textos de la interfaz | `src/i18n/locales/` |
| Colores y tipografía | `src/index.css` |

Para sumar un proyecto, agregarlo en `src/data/projects.ts` y poner su imagen para compartir en `public/og/<id>.jpg` (1200 × 630). El build falla si falta esa imagen.

## Build

```bash
npm run lint
npm run build
```

Después de compilar, `scripts/generate-og-pages.mjs` genera una página HTML por proyecto con su título, descripción e imagen. Hace falta porque WhatsApp y LinkedIn leen el HTML sin ejecutar JavaScript.

Vercel publica cada push a `main`.
