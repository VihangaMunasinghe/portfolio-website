# Competition photos

Drop the photos for your awards in this folder. They appear as the top image of the matching
award card in the **Recognition** section (a masonry gallery; click a photo to enlarge it).
An award with no photo shows an icon panel instead.

## How the match works

Each award in `src/data/achievements.ts` has an `image` name. Name your file exactly that, with
any of these extensions: `.jpg` `.jpeg` `.png` `.webp` `.avif`.

| Award | File name (pick any extension) |
|---|---|
| Best Undergraduate AI Project – Merit Award (SLAAI) | `slaai-ai-project-award` |
| Finalist, ICBI SDG Youth Challenge | `icbi-sdg-youth-challenge` |
| NASA Space Apps Challenge | `nasa-space-apps` |
| 1st Runner-up, Tech Triathlon | `tech-triathlon` |
| Semi-finalist, IDEALIZE | `idealize` |

Example: `src/assets/competitions/nasa-space-apps.jpg`

- A missing file is fine: that award simply shows no photo.
- To use a different name, change the `image` value in `src/data/achievements.ts`.
- Any shape works (landscape, portrait, square): each photo keeps its own proportions in the
  gallery. Use at least 1200px on the long side. Astro resizes and compresses them at build
  time, so the original can be large.
- Only use photos you're happy to have public (check anyone who appears in them).
