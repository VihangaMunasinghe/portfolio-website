import type { Publication } from '../types';

// `url` is null until the IEEE Xplore / DOI / publisher page is live.
// Only render the card arrow + link when `url` is set.
export const publications: Publication[] = [
  {
    "venue": "IEEE ICATC 2026",
    "title": "A Multi-Agent AI Framework with Multimodal RAG for Enhanced Crop Disease Diagnostics",
    "type": "Conference paper",
    "meta": "2026 · Pages 1–6",
    "book": null,
    "status": "published",
    "url": null,
    "highlight": true
  },
  {
    "venue": "Wiley-Scrivener · In press",
    "title": "Next-Generation Smart Agriculture: Harnessing Agentic AI for Adaptive Ecosystems",
    "type": "Book chapter",
    "meta": "In press · 2026",
    "book": "Integrated Machine Learning with Mathematical and Statistical Models",
    "status": "in-press",
    "url": null,
    "highlight": false
  }
];
