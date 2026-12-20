import { readFile, writeFile, rm } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import { build } from 'vite';

// Render the actual page at build time; do not maintain a separate SEO-only copy.
const root = fileURLToPath(new URL('../', import.meta.url));
const serverDir = path.join(root, 'dist-server');
try {
  await build({
    configFile: path.join(root, 'vite.config.ts'),
    mode: 'production',
    logLevel: 'warn',
    build: {
      ssr: path.join(root, 'src/entry-server.tsx'),
      outDir: serverDir,
      emptyOutDir: true,
      rollupOptions: { output: { entryFileNames: 'entry-server.js' } },
    },
  });
  const { render } = await import(pathToFileURL(path.join(serverDir, 'entry-server.js')).href);
  const output = path.join(root, 'dist/index.html');
  const template = await readFile(output, 'utf8');
  const placeholder = '<div id="root"></div>';
  if (!template.includes(placeholder)) throw new Error('Missing app root for pre-rendering.');
  const markup = render();
  if (!markup.includes('<h1>') || !markup.includes('id="work"')) {
    throw new Error('Pre-rendered portfolio is missing its main content.');
  }
  const page = template.replace(placeholder, () => `<div id="root" data-prerendered="true">${markup}</div>`);
  await writeFile(output, page);

  // GitHub Pages serves 404.html for unknown URLs. The site is a single page,
  // so show it there too, but keep search engines from indexing those URLs.
  const robots = /<meta name="robots" content="[^"]*" \/>/;
  if (!robots.test(page)) throw new Error('Missing robots meta tag for 404 page.');
  await writeFile(path.join(root, 'dist/404.html'), page.replace(robots, '<meta name="robots" content="noindex" />'));
  console.log('Pre-rendered index.html and 404.html.');
} finally {
  await rm(serverDir, { recursive: true, force: true });
}
