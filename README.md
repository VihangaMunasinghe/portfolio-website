# Vihanga Munasinghe — Portfolio

Personal portfolio built with [Astro](https://astro.build) (static output), deployed to GitHub Pages.

- Content: `src/data/*.ts` (all copy lives here; components never hard-code text)
- Design reference: `docs/design/`
- Deployment: `docs/DEPLOY.md`

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # type-check (astro check) + static build into dist/
npm run preview
```

## Deploy

Every push to `main` runs `.github/workflows/deploy.yml`: it installs from `package-lock.json`,
runs `npm run build` (which fails on any type error) and publishes `dist/` to GitHub Pages.
It can also be started by hand from the repository's **Actions** tab.

One-time repository setup (Settings → Pages → Source: **GitHub Actions**) and the custom domain
steps are in `docs/DEPLOY.md`.

The site lives at <https://vihangamunasinghe.com>. The domain appears in two places that must
stay in sync:

- `astro.config.mjs` → `site` (canonical URLs, Open Graph, JSON-LD)
- `public/CNAME`
