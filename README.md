# 3BaaDi Creator Portfolio

Live at **https://3baadi.net**

A static single-page portfolio (React + Vite + Tailwind) that is pre-rendered to HTML at build time.
It has no backend, database or API keys. It is hosted free on GitHub Pages.

## Edit and preview locally

Requires Node.js 24.

```sh
npm ci             # install exact dependency versions
npm run dev        # live-reloading preview at http://localhost:5173/
npm run build      # production build into dist/
npm run preview    # serve dist/ at http://localhost:4173/
npm run typecheck  # TypeScript check
```

Most of the content (videos, partners, text, contact email) is in `src/Refresh.tsx`.
Images are in `public/images/`.

## Publish a change

Commit and push to `main`. The GitHub Actions workflow (`.github/workflows/deploy.yml`) builds
the site and deploys it to GitHub Pages in about a minute. Progress shows in the **Actions** tab.
To redeploy without a code change, use **Actions → Deploy to GitHub Pages → Run workflow**.

## How the site address works

Nothing in the code is tied to the domain. On every deploy the workflow asks GitHub where the
site is served (**Settings → Pages → Custom domain**) and passes the answer to the build:

| Variable    | Set by CI to          | Local default        | Used for                                         |
| ----------- | --------------------- | -------------------- | ------------------------------------------------ |
| `BASE_PATH` | `/`                   | `/`                  | Path prefix for scripts, styles and images       |
| `SITE_URL`  | `https://3baadi.net`  | `https://3baadi.net` | Canonical/social links, `robots.txt`, `sitemap.xml` |

To move to another domain, point its DNS at GitHub, change the custom domain in Settings → Pages,
and redeploy. If the custom domain is removed, the next deploy builds for
`https://mohamaddr.github.io/3baadi-portfolio/` automatically.

## Domain and DNS (Cloudflare)

`3baadi.net` is registered at Cloudflare Registrar (auto-renew on). DNS records:

| Type  | Name                                | Value                                   | Proxy             |
| ----- | ----------------------------------- | --------------------------------------- | ----------------- |
| A     | `@`                                 | `185.199.108.153`                       | DNS only (grey)   |
| A     | `@`                                 | `185.199.109.153`                       | DNS only (grey)   |
| A     | `@`                                 | `185.199.110.153`                       | DNS only (grey)   |
| A     | `@`                                 | `185.199.111.153`                       | DNS only (grey)   |
| CNAME | `www`                               | `mohamaddr.github.io`                   | DNS only (grey)   |
| TXT   | `_github-pages-challenge-mohamaddr` | GitHub domain-verification code         | —                 |

- Keep the records **grey (DNS only)**. If they are orange (proxied), GitHub cannot issue or renew the HTTPS certificate.
- Keep the TXT record. It proves to GitHub that the domain belongs to this account.
- HTTPS is enforced in Settings → Pages. GitHub renews the certificate automatically.

## Notes

- `public/googlef310e4cdbf27d1a2.html` is the Google Search Console verification file for the old domain, 3baadi.com.
- The old domain 3baadi.com was bought through Replit and is still locked there.
