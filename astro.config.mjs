// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages with a custom domain: `site` is the domain, and there is no `base`.
// The domain is also in public/CNAME; keep the two in sync (see docs/DEPLOY.md).
export default defineConfig({
  site: 'https://vihangamunasinghe.com',
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  prefetch: false,
});
