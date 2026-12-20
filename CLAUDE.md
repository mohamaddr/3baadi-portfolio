# CLAUDE.md

Guidance for Claude when working in this repo. See README.md for the human-facing overview.

## What this is

A static, single-page creator portfolio for 3BaaDi (React 19 + Vite 7 + Tailwind 4, TypeScript).
It is live at https://3baadi.net on GitHub Pages (repo `mohamaddr/3baadi-portfolio`, public).
It was migrated out of a Replit pnpm workspace, and nothing Replit-specific remains.

## Rules

- **Keep it static.** Don't add a backend, database, server functions, API keys or anything that needs
  runtime secrets. If a feature would need one, explain the hosting impact and ask first.
- **Never hard-code the domain or a leading `/` for assets in code.** In TSX, build public asset URLs as
  `` `${import.meta.env.BASE_URL}images/...` ``. Vite rewrites `/images/...` automatically in `index.html`
  and CSS `url()`. In `index.html`, use the `__SITE_URL__` placeholder for absolute URLs (filled by the
  `site-meta` plugin in `vite.config.ts`).
- **Don't put secrets or private data in the repo, because it is public.** Strip image metadata before
  adding photos or screenshots.
- **Ask the user before you push, create releases, or change repo, Pages or DNS settings.**
  Commit identity is set repo-locally to `mohamaddr <33545696+mohamaddr@users.noreply.github.com>`.
  Keep it this way and never commit with a personal email.

## Layout

- `src/Refresh.tsx`: almost all page content and sections (videos, short-form, partners, contact).
- `src/AudienceInsights.tsx`: audience section.
- `src/main.tsx` and `src/entry-server.tsx`: client hydrate and SSR render of the same tree.
- `scripts/prerender.mjs`: after `vite build`, SSR-renders the app into `dist/index.html` and writes
  `dist/404.html` (the same page, `noindex`).
- `vite.config.ts`: reads `BASE_PATH` and `SITE_URL` (local defaults `/` and `https://3baadi.net`),
  and emits `robots.txt` and `sitemap.xml`.
- `public/`: static files copied as-is (images, Google verification file for the old domain).

## Commands

```sh
npm ci && npm run typecheck && npm run build   # same as CI
npm run dev                                     # http://localhost:5173/
```

To test a project-page build locally:
`BASE_PATH=/test-repo/ SITE_URL=http://localhost:4173/test-repo npm run build`, then
`BASE_PATH=/test-repo/ npm run preview` and open http://localhost:4173/test-repo/.

## Deploy

`.github/workflows/deploy.yml` runs on push to `main` (and on manual dispatch). `actions/configure-pages`
reports the Pages `base_path` and `base_url` from **Settings → Pages**, and these become `BASE_PATH` and `SITE_URL` for
the build. So changing the custom domain needs no code change, only a redeploy. Actions are pinned by commit SHA
with the version in a comment. To update one, resolve the new tag's SHA and keep the comment.

The `github-pages` environment only allows deployments from the `main` branch.

## Domain and DNS

3baadi.net is registered at Cloudflare. DNS has 4 GitHub A records for `@`, a `www` CNAME to
`mohamaddr.github.io`, and the TXT record `_github-pages-challenge-mohamaddr`. All are **DNS only (grey)**,
because proxying (orange) breaks GitHub's HTTPS certificate. HTTPS is enforced.

## Windows gotchas (this dev machine)

- In Git Bash, set `MSYS_NO_PATHCONV=1` when passing `BASE_PATH=/x/`, or it is rewritten to a Windows path.
- A running `vite preview` or `vite dev` locks native modules, so `npm ci` fails with EPERM. Stop the server first.
- `.npmrc` sets `ignore-scripts=true` deliberately (supply-chain hardening). The build works without install scripts.
- `gh` is installed at `C:\Program Files\GitHub CLI\gh.exe`. Shells started before it was installed may need PATH refreshed.

## Open items

- The two TikTok short-form cards in `src/Refresh.tsx` use signed tiktokcdn thumbnail URLs that expired
  around October 2026, so they show the text fallback. The fix is to save the images to `public/images/` and reference them via `BASE_URL`.
- The old domain 3baadi.com is still locked at Replit. If it is recovered, transfer it to Cloudflare and redirect it to 3baadi.net.
