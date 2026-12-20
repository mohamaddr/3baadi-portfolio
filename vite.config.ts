import path from 'node:path';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, type Plugin } from 'vite';

// BASE_PATH: URL path the site is served from.
//   "/"        -> custom domain (https://3baadi.com/) or https://<user>.github.io/
//   "/<repo>/" -> project page at https://<user>.github.io/<repo>/
// SITE_URL: full public address of the site root, no trailing slash.
//   Used for canonical/social links, robots.txt and sitemap.xml.
// In CI both come from GitHub (Settings > Pages); these defaults are for local builds.
const basePath = normalizeBase(process.env.BASE_PATH ?? '/');
const siteUrl = (process.env.SITE_URL ?? 'https://3baadi.net').replace(/\/+$/, '');

function normalizeBase(value: string): string {
  const trimmed = value.trim().replace(/^\/+|\/+$/g, '');
  return trimmed ? `/${trimmed}/` : '/';
}

// Fills the __SITE_URL__ placeholder in index.html and writes
// robots.txt + sitemap.xml for the configured address.
function siteMeta(): Plugin {
  return {
    name: 'site-meta',
    transformIndexHtml: {
      order: 'pre',
      handler: (html) => html.replaceAll('__SITE_URL__', siteUrl),
    },
    generateBundle() {
      if (this.environment?.config.build.ssr) return;
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
      });
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source:
          '<?xml version="1.0" encoding="UTF-8"?>\n' +
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
          `  <url>\n    <loc>${siteUrl}/</loc>\n  </url>\n</urlset>\n`,
      });
    },
  };
}

export default defineConfig({
  base: basePath,
  plugins: [react(), tailwindcss(), siteMeta()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, 'src'),
    },
  },
  root: path.resolve(import.meta.dirname),
  build: {
    outDir: path.resolve(import.meta.dirname, 'dist'),
    emptyOutDir: true,
  },
  server: {
    port: Number(process.env.PORT) || 5173,
  },
  preview: {
    port: Number(process.env.PORT) || 4173,
  },
});
