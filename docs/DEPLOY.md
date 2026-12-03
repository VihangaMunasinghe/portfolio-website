# Deploying to GitHub Pages with a custom domain

## One-time setup (you do these, on github.com and at your domain registrar)

1. **Create the repository** on GitHub, e.g. `portfolio-website`. Make it **public**, because GitHub Pages is
   free for public repos (private repos need a paid plan).
2. **Push this folder** to the `main` branch, including `package-lock.json`.
3. **Settings → Pages → Build and deployment → Source: "GitHub Actions"**. The workflow in
   `.github/workflows/deploy.yml` then builds and deploys on every push to `main`.
4. **DNS at your registrar** (replace `example.com` with your domain):

   | Type | Host | Value |
   |---|---|---|
   | A | @ | 185.199.108.153 |
   | A | @ | 185.199.109.153 |
   | A | @ | 185.199.110.153 |
   | A | @ | 185.199.111.153 |
   | AAAA (optional) | @ | 2606:50c0:8000::153, 2606:50c0:8001::153, 2606:50c0:8002::153, 2606:50c0:8003::153 |
   | CNAME | www | `<your-github-username>.github.io` |

   Remove any old parking or forwarding A/CNAME records for `@` and `www`. DNS can take up to 24 hours.
5. **Settings → Pages → Custom domain**: enter `example.com` → Save → wait for the DNS check → tick
   **Enforce HTTPS** once it's available.
6. Recommended: **verify the domain** under your GitHub profile → Settings → Pages, so nobody else can claim it.

## In the code (Claude Code does this once you tell it the domain)
- `public/CNAME` contains just the domain on one line, e.g. `example.com`.
- `astro.config.mjs`: `site: 'https://example.com'` and **no `base`**.

## Check
`dig example.com +noall +answer` should list the four GitHub IPs, and `dig www.example.com +noall +answer`
should show the CNAME to `<username>.github.io`.
