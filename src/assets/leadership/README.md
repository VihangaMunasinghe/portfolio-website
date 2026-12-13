# Leadership photos

Each role in `src/data/leadership.ts` has its own folder here, named after the role's `id`:

| Role | Folder |
|---|---|
| Program Committee Lead, Hit the Grounds 2026 | `hit-the-grounds-2026/` |
| Technical Lead, </ Dev.Team > · AIESEC Sri Lanka | `aiesec-devteam/` |
| Vice President, Technology, IDEALIZE 2025 | `idealize-2025/` |
| Event Core Committee Member, CSE40 · University of Moratuwa | `cse40-codex/` |
| Value Delivery Team Leader, OGV · AIESEC in Colombo South | `aiesec-ogv-vd/` |

Drop photos (`.jpg` `.jpeg` `.png` `.webp` `.avif`) into a role's folder and they appear as small
square thumbnails at the bottom of that card. Clicking one opens it full size, and the arrows
(or ← / →) step through all of that role's photos.

- Order = file name order, so prefix them if you care: `01-stage.jpg`, `02-team.jpg`, …
- Up to 5 thumbnails show; the 5th shows "+N" when there are more (all of them are in the viewer).
- An empty folder = no photo row on that card.
- Any size or shape works: thumbnails are cropped to squares, the viewer shows the whole photo.
  Astro resizes and compresses everything at build time.
- Only use photos you're happy to have public (check anyone who appears in them).
- A new role? Add it to `src/data/leadership.ts`, then create a folder with the same `id`.
