// Runs after `vite build`. Link previews (WhatsApp, LinkedIn, Slack) read the
// meta tags from the raw HTML and never run the app's JavaScript, so every
// route would share the home page preview. This writes one copy of index.html
// per project with its own title, description and image, plus the sitemap.
import { createServer } from 'vite';
import { mkdir, readFile, writeFile } from 'node:fs/promises';

const SITE_URL = 'https://portfolio-fabrizzio.vercel.app';
const DIST = 'dist';

const escapeAttr = (value) =>
  value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');

function replaceTag(html, pattern, replacement) {
  if (!pattern.test(html)) {
    throw new Error(`Tag not found in index.html: ${pattern}`);
  }
  return html.replace(pattern, replacement);
}

function setMeta(html, attr, name, content) {
  const pattern = new RegExp(`<meta ${attr}="${name}" content="[^"]*" />`);
  return replaceTag(html, pattern, `<meta ${attr}="${name}" content="${escapeAttr(content)}" />`);
}

const server = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
  // Only reads the project data, so there is nothing to pre-bundle.
  optimizeDeps: { noDiscovery: true, include: [] },
});
const { projects } = await server.ssrLoadModule('/src/data/projects.ts');
await server.close();

const template = await readFile(`${DIST}/index.html`, 'utf8');

for (const project of projects) {
  const title = `${project.title.es} | Fabrizzio Sana`;
  const description = project.shortDescription.es;
  const url = `${SITE_URL}/project/${project.id}`;
  const image = `${SITE_URL}/og/${project.id}.jpg`;

  let html = replaceTag(template, /<title>[^<]*<\/title>/, `<title>${escapeAttr(title)}</title>`);
  html = replaceTag(html, /<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />`);
  html = setMeta(html, 'name', 'description', description);
  html = setMeta(html, 'property', 'og:title', title);
  html = setMeta(html, 'property', 'og:description', description);
  html = setMeta(html, 'property', 'og:type', 'article');
  html = setMeta(html, 'property', 'og:image', image);
  html = setMeta(html, 'property', 'og:url', url);
  html = setMeta(html, 'name', 'twitter:title', title);
  html = setMeta(html, 'name', 'twitter:description', description);
  html = setMeta(html, 'name', 'twitter:image', image);

  html = replaceTag(
    html,
    /<noscript>[\s\S]*?<\/noscript>/,
    () =>
      `<noscript><h1>${escapeAttr(project.title.es)}</h1>${[description, project.problem.es, project.solution.es]
        .flatMap((text) => text.split('\n\n'))
        .map((text) => `<p>${escapeAttr(text)}</p>`)
        .join('')}<p><a href="/">Fabrizzio Sana</a></p></noscript>`,
  );

  await readFile(`${DIST}/og/${project.id}.jpg`).catch(() => {
    throw new Error(`Missing preview image: public/og/${project.id}.jpg`);
  });

  await mkdir(`${DIST}/project/${project.id}`, { recursive: true });
  await writeFile(`${DIST}/project/${project.id}/index.html`, html);
}

// Vercel serves this file, with a 404 status, for any address that does not exist.
await writeFile(
  `${DIST}/404.html`,
  replaceTag(template, /<link rel="canonical" href="[^"]*" \/>/, '<meta name="robots" content="noindex" />'),
);

const urls = ['/', ...projects.map((project) => `/project/${project.id}`)];
await writeFile(
  `${DIST}/sitemap.xml`,
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((path) => `  <url><loc>${SITE_URL}${path}</loc></url>`).join('\n')}
</urlset>
`,
);

console.log(`Generated ${projects.length} project preview pages`);
