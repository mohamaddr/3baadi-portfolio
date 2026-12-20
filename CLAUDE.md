# CLAUDE.md

Guidance for Claude when working in this repo.

## What this is

A static, single-page creator portfolio (React 19 + Vite 7 + Tailwind 4, TypeScript), deployed to
GitHub Pages and served at https://3baadi.net.

## Rules

- **Keep it static.** Don't add a backend, database, server functions, API keys or anything that needs
  runtime secrets. If a feature would need one, explain the hosting impact and ask first.
- **Never hard-code the domain or a leading `/` for assets in code.** In TSX, build public asset URLs as
  `` `${import.meta.env.BASE_URL}images/...` ``. Vite rewrites `/images/...` automatically in `index.html`
  and CSS `url()`. In `index.html`, use the `__SITE_URL__` placeholder for absolute URLs (filled by the
  `site-meta` plugin in `vite.config.ts`).
- **This repo is public.** Don't commit secrets, private data, or infrastructure and DNS details. Strip image
  metadata before adding photos or screenshots.
- **Ask the user before you push or change repo, Pages or DNS settings.** Keep the existing repo-local
  commit identity (a GitHub noreply address), and never commit with a personal email.

## Layout

- `src/Refresh.tsx`: almost all page content and sections.
- `src/AudienceInsights.tsx`: audience section.
- `src/main.tsx` and `src/entry-server.tsx`: client hydrate and SSR render of the same tree.
- `scripts/prerender.mjs`: after `vite build`, SSR-renders the app into `dist/index.html` and writes `dist/404.html`.
- `vite.config.ts`: reads the `BASE_PATH` and `SITE_URL` env vars (defaults `/` and `https://3baadi.net`) and
  emits `robots.txt` and `sitemap.xml`.

## Commands

```sh
npm ci && npm run typecheck && npm run build   # same as CI
npm run dev                                     # http://localhost:5173/
```

## Deploy

`.github/workflows/deploy.yml` runs on push to `main`. `actions/configure-pages` supplies the Pages
base path and URL from the repo's Pages settings, so a domain change needs only a redeploy, not a code change.
Actions are pinned by commit SHA with the version in a comment.

## Notes

- `.npmrc` sets `ignore-scripts=true` deliberately (supply-chain hardening).
- On Windows Git Bash, set `MSYS_NO_PATHCONV=1` when passing `BASE_PATH=/x/`. Stop any running `vite`
  server before `npm ci`, or it fails with EPERM.
- Open item: the two TikTok cards in `src/Refresh.tsx` use expired CDN thumbnail URLs and show a text
  fallback. Fix by saving the images to `public/images/`.
