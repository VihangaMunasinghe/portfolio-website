# Vihanga Munasinghe — Portfolio (Astro)

Personal portfolio for a **job-seeking software engineer** (not a freelancer). One long
single page plus a page for each project, hosted on **GitHub Pages** at a custom domain.

## Read these first
1. `docs/design/DESIGN-SPEC.md`: design system, every section, animations, breakpoints.
2. `docs/design/screenshots/*.png`: the **visual target**, desktop (1440) and mobile (390) for each section.
3. `docs/design/sections/*.dc.html`: the original design source. It's plain HTML+CSS with
   `{{handlebars}}` holes and a small `class Component` per file. **Copy CSS values, SVG line-art,
   icon paths and keyframes from here.** Don't reinvent them. (`Mobile-*.dc.html` are only wrappers.)
4. `docs/DEPLOY.md`: GitHub Pages and custom domain setup.
5. `src/data/*.ts` + `src/types/index.ts`: **all content is already written here**. Render from
   these files and never hard-code copy in components. `docs/CONTENT-source.md` is the owner's original
   content brief, for reference only. Where it differs from `src/data`, `src/data` wins (it has
   later design decisions, e.g. shorter card summaries).

## Stack and rules
- Astro (latest stable), TypeScript strict, **static output** (`output: 'static'`).
- No UI framework. Use `.astro` components, scoped CSS and small vanilla `<script>`s.
  Avoid adding React/Vue/Tailwind unless something truly needs it.
- Fonts: **Plus Jakarta Sans** (400–800) for everything; **Space Grotesk 700** only for the
  "Vihanga" logo wordmark. Self-host via `@fontsource` packages (no Google Fonts request).
- Icons: tech logos come from `simple-icons` (slugs in `src/data/skills.ts`). UI icons are the inline
  SVGs found in the design files.
- Images: use `astro:assets` `<Image>` for the profile photo (`src/assets/` copy) with proper
  width/height and `loading="eager"` + `fetchpriority="high"` in the hero.
- Accessibility: semantic landmarks, one `<h1>` (hero), visible focus styles, `aria-expanded` on
  toggles, a modal with focus trap + **Esc to close** + scroll lock, `prefers-reduced-motion` respected
  everywhere, colour contrast ≥ 4.5:1 for body text.
- Performance target: Lighthouse ≥ 95 in all four categories on mobile. Ship minimal JS.
- **Never publish**: phone number, referees, home address, GPA or "student/final-year" wording.

## Required file structure (some files already exist and are empty; fill or delete them)
```
src/
  layouts/BaseLayout.astro      # <head>: SEO title/description, OG/Twitter tags, canonical, favicon, theme-color #141110, JSON-LD Person
  components/layout/Header.astro  Footer.astro
  components/sections/Hero.astro About.astro Projects.astro Experience.astro Leadership.astro Skills.astro Recognition.astro Contact.astro
  components/ui/ Button.astro Tag.astro SectionHeading.astro ProjectCard.astro ProjectModal.astro ProjectArt.astro TechIcon.astro
  pages/index.astro             # all sections in order
  pages/projects/[slug].astro   # one shareable page per project (getStaticPaths from src/data/projects.ts)
  pages/404.astro
  styles/global.css             # tokens (CSS custom properties), resets, shared section system, reveal fallback
  scripts/                      # small TS modules: reveal.ts, roles.ts, projects.ts (filter/more/modal), clipboard.ts
```
**Delete** (not in the design): `Achievements.astro` (becomes `Recognition.astro`), `Education.astro`,
`Publications.astro`, `src/data/education.ts`, `certifications.ts`, `src/pages/projects/index.astro`.
(Leadership was added back later at the owner's request: `Leadership.astro` + `src/data/leadership.ts`.)

## Behaviour checklist
- Header: logo (VM tile SVG = `public/images/brand/logo-icon.svg` + "Vihanga" wordmark with a white dot on the "ı"),
  nav links (smooth scroll), white "Let's talk" pill → `#contact`. Under 860px: hamburger → full-screen menu.
- Hero: "Hello, I'm a" + vertically scrolling role ticker (CSS keyframes, list from `profile.roles`),
  large name at the bottom over the photo, photo blended into the dark background with gradients.
  On scroll the photo slowly scales and darkens and the copy lifts away.
- About (**light/cream section**): paragraph with `**bold**` phrases rendered in bronze, 4 focus chips,
  divider, closing line, GitHub/LinkedIn/Email icon buttons + bronze "Download CV" pill; right side is a
  dark framed panel holding the animated desk line-art.
- Works: filter pills (All / AI & Data / Identity & Security / Full-stack & Mobile), card grid
  (3 cols → 2 → 1), each card has its animated line-art (`art` key), badge, category·year, title, summary,
  tags. Show **6 cards on desktop / 3 on mobile** then a "Show N more projects / Show less" button
  (N depends on the active filter and breakpoint). Clicking a card opens the **modal** with full details
  and prev/next. The modal should also link to `/projects/<slug>`. "More on GitHub" pill at the bottom.
- Experience (jobs/internships only, `src/data/experience.ts`): plain entries on the cream page (no card),
  timeline rail in the left gutter (ring per entry, line fills in bronze as you scroll), date column,
  title/org/location, optional intro, first 2 bullets + `<details>` "Show N more", tag pills.
- Leadership (`src/data/leadership.ts`, newest first): dark section, grid of numbered cards (01, 02…),
  date tag, role, organisation, first 2 bullets + `<details>` "Show N more". Must look different from
  Experience.
- Tech Stack: accordion of 5 groups, all groups collapsed by default, collapsed rows show an icon preview,
  "Expand all / Collapse all" button, tiles with brand-colour hover.
- Recognition (**light/cream section**): dark publication cards (arrow + link only when `url` is set),
  awards list with round icon, title, org and year.
- Contact: "Let's connect." heading, Copy email (clipboard + "Copied!" for 2s) and Download CV buttons,
  rotating "OPEN TO OPPORTUNITIES" badge, 3 large link rows (Email / LinkedIn / GitHub) with a bronze
  fill-up hover. Footer: logo, nav, © year, back-to-top.
- Scroll reveals: use CSS `animation-timeline: view()` **with an IntersectionObserver fallback** that
  adds `.is-visible` for browsers without it (Safari/Firefox). Content must be visible with JS disabled.

## Commands
- `npm run dev`, `npm run build`, `npm run preview`. Run `npm run build` and fix all errors/warnings before finishing.
- Commit `package-lock.json` (the GitHub Action relies on the lockfile).

## Open TODOs (owner will supply; leave clean placeholders, never fake data)
- `public/CNAME` + `site` in `astro.config.mjs` → the owner's domain (see docs/DEPLOY.md).
- Project repo/demo links (`projects[].links`), publication URLs (`publications[].url`).
- Optional org logos for the Experience timeline.
