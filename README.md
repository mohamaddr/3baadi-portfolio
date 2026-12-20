# 3BaaDi Creator Portfolio

Static single-page portfolio (React + Vite + Tailwind), pre-rendered to HTML at build time.
No backend, database or API keys.

## Local development

```sh
npm ci
npm run dev        # http://localhost:5173/
npm run build      # outputs dist/
npm run preview    # serves dist/ at http://localhost:4173/
```

## Build settings

| Variable    | Default              | Purpose                                                              |
| ----------- | -------------------- | -------------------------------------------------------------------- |
| `BASE_PATH` | `/`                  | URL path the site lives under: `/` for a domain, `/<repo>/` for `username.github.io/<repo>/` |
| `SITE_URL`  | `https://3baadi.com` | Public address used in canonical/social tags, `robots.txt`, `sitemap.xml` |

Example: `BASE_PATH=/3baadi-portfolio/ SITE_URL=https://username.github.io/3baadi-portfolio npm run build`

## Deployment

`.github/workflows/deploy.yml` builds and deploys to GitHub Pages on every push to `main`.
It reads the Pages address automatically, so adding a custom domain later in
**Settings → Pages** switches the build to `BASE_PATH=/` and that domain with no code change.

One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

`public/googlef310e4cdbf27d1a2.html` is the Google Search Console verification file for 3baadi.com.
