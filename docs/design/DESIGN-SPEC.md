# Design spec

The design was made on a Claude Design canvas. The exact source for each section is in `sections/*.dc.html`.
When a value here and a source file disagree, **the source file wins**. The screenshots in `screenshots/`
are the visual target.

## 1. Tokens

```css
:root {
  /* Dark surfaces (warm, never pure black) */
  --bg-deep:   #0E0C0B;   /* tone A: Experience */
  --bg-hero:   #141110;   /* hero + page background */
  --bg-warm:   linear-gradient(180deg,#14100E 0%,#1C1613 50%,#14100E 100%); /* tone B: Works, Tech Stack, Contact */
  --card:      #1D1917;   /* cards, tiles */
  --card-hover:#25201D;
  --panel:     #191513;   /* line-art backgrounds, modal panel */

  /* Light surfaces (About + Recognition are inverted) */
  --bg-cream:  #F1E8DC;
  --ink:       #1B1715;   /* headings on cream */
  --ink-body:  #4B4139;   /* body on cream */
  --ink-muted: #7A6A5C;
  --accent-on-cream: #A8662A; /* bronze text on cream (contrast-safe) */

  /* Text on dark */
  --white:     #FFFFFF;   /* real white for headings */
  --cream:     #E9DED2;   /* strong body */
  --body:      #C9BCAE;   /* bullets, paragraphs */
  --taupe:     #B3A598;   /* secondary */
  --muted:     #8C7F75;   /* labels, meta */

  /* Accent */
  --bronze:    #D29A62;
  --bronze-12: rgba(210,154,98,.14);

  --line:      rgba(255,255,255,.1);
  --radius-card: 24px;   --radius-panel: 32px;   --radius-pill: 999px;
  --max-w: 1280px;       --pad-x: 80px (desktop) / 20px (mobile);
  --section-py: 140px (desktop) / 88px (mobile);
}
```

Section background order (alternating so it never looks flat):
Hero `#141110` (photo) → **About cream** → Works warm → Experience deep → Tech Stack warm → **Recognition cream** → Contact warm.

Every dark section has one soft bronze radial **glow** (`.s-glow`, 900px circle, `rgba(210,154,98,.13)`; .28 on cream)
that drifts down as you scroll.

## 2. Typography (Plus Jakarta Sans; sentence case everywhere, no ALL-CAPS UI)

| Role | Size | Weight | Tracking |
|---|---|---|---|
| Section label ("About Me", "Selected Work"…) | 20px | 600 | 0, bronze, **no line or dot before it** |
| Section heading (h2) | clamp(38px, 4.2vw, 60px) | 700 | -1.2px, line-height 1.1 |
| Contact heading | clamp(44px, 5.6vw, 84px) | 700 | -2px (+ bronze ".") |
| Hero greeting / role | clamp(38px, 4.4vw, 64px) | 700 | -1.5px; role line in bronze |
| Hero name | 7vw desktop / 13vw mobile | 800 | -0.04em, 2 lines |
| Body large (About) | clamp(17px, 1.5vw, 20px) | 500 | line-height 1.7 |
| Body | 15px | 400–500 | line-height 1.6 |
| Card title | 20–22px | 700 | -0.3px |
| Meta / tags | 12–14px | 600 | 0 |

Logo: 36px VM tile (`public/images/brand/logo-icon.svg`) + "Vihanga" in **Space Grotesk 700**, 24px,
-0.04em, where the "i" is a dotless "ı" with a small white square dot (see `Main.dc.html` `.logo`).

## 3. Components
- **Pill buttons**, all fully rounded. Primary: white bg + dark text + bronze circular arrow badge on the right
  ("Let's talk", "More on GitHub"). Accent: bronze bg + dark text + white arrow badge ("Download CV").
  Ghost: transparent + `1px rgba(255,255,255,.22)` border (on cream: `rgba(27,23,21,.22)`).
  Hover: arrow badge nudges 3px or rotates; ghost border turns bronze.
- **Cards**: `--card`, 1px `rgba(255,255,255,.08)` border, radius 24, hover lifts 6px + bronze border + `--card-hover`.
- **Tags**: 12px/500, `rgba(255,255,255,.06)` bg, radius 999, padding 6px 12px.
- **Line-art illustrations** (project cards, About desk): stroke-only SVGs, `rgba(255,255,255,.28)` + bronze,
  stroke-width ~1.4, with tiny looping CSS animations (`.flow` dashes, `.pulse`, `.blink`, `.typing`). **Copy them
  verbatim** from `Works.dc.html` (one per `art` key) and `About.dc.html`.

## 4. Sections (see the matching screenshot)
1. **Hero** (`Main.dc.html`, 900px tall desktop, ≥830 mobile). Photo on the right ~60% width, blended with three
   gradients (`.shade` in source). Copy on the left: "Hello, I'm a" / bronze rotating role (7 items incl. a
   duplicate of the first for a seamless loop, 15.6s, height 1.32em, soft mask). Name bottom-left over the photo.
   Entrance: header fades down, copy fades up, name rises in.
2. **About** (cream). Two columns (text 1fr / dark art panel 1fr, gap 80). Chips have a bronze outline icon.
3. **Works**: header row (label + h2 left, filter pills right), 3-column grid (gap 24), "Show N more", "More on GitHub".
   **Modal**: centred panel max 980px, art header, period chip, title, optional subtitle, 1–2 overview paragraphs,
   Highlights (or "Proposed features"), My contribution, Domains, Tech stack chips, optional bronze link button,
   prev/next + counter, close X. Esc/overlay closes it.
4. **Experience**: grid `200px | 28px | 1fr`, the line sits at `left: calc(200px + 28px + 13px)`. Under 760px the
   date moves above the title and the line goes to the left edge.
5. **Tech Stack**: rows `01 Programming Languages · 6 tools`, round chevron button (bronze when open),
   tiles 128×116 with the logo + name. Mobile: 3 tiles per row, previews hidden.
6. **Recognition** (cream): 2 columns, publications (dark cards with shadow) | awards list.
7. **Contact + footer**: heading + 2 buttons left, rotating badge right (SVG textPath, 18s spin), link rows below
   (`01 [icon] Email   value   ↗`). On mobile the values break only at "/" or "@" (`<wbr>`). Footer has a top border.

## 5. Motion (all disabled by `prefers-reduced-motion: reduce`)
- Scroll-driven (`animation-timeline: view()`): section headings fade up 40px; cards rise 60px + scale .97;
  timeline rows slide in from -60px; the timeline line draws top to bottom; glows drift; hero photo scales to 1.22 and
  darkens while the copy lifts away.
- **Fallback required**: if `CSS.supports('animation-timeline: view()')` is false, use an IntersectionObserver
  that adds `.is-visible` and transition-based reveals instead. Skip the purely decorative parallax.
- Micro: card hover lift, arrow nudges, chevron rotation, copy-email "Copied!" state, rotating contact badge.

## 6. Breakpoints
- `≤ 860px`: header collapses to a hamburger; hero becomes a stacked layout (photo top, copy over the faded bottom).
- `≤ 760px`: single column everywhere, section padding 88px 20px, Works shows 3 cards, Tech tiles 3/row,
  contact rows become `icon | value | arrow`.
- Works grid: `repeat(auto-fill, minmax(min(340px,100%), 1fr))`, gap 24, which gives 3 columns at 1280px, then 2, then 1.
