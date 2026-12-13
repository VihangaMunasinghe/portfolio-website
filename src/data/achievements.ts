import type { Achievement } from '../types';

// `image` (optional) = the name of a photo in src/assets/competitions/, without the extension
// (e.g. "nasa-space-apps" for nasa-space-apps.jpg / .png / .webp). No file with that name =
// no photo shown for that award, nothing breaks. See src/assets/competitions/README.md.
export const achievements: Achievement[] = [
  {
    "year": 2026,
    "title": "Best Undergraduate AI Project – Merit Award",
    "org": "Sri Lanka Association for Artificial Intelligence (SLAAI)",
    "icon": "medal",
    "image": "slaai-ai-project-award"
  },
  {
    "year": 2026,
    "title": "Finalist",
    "org": "ICBI SDG Youth Challenge",
    "icon": "globe",
    "image": "icbi-sdg-youth-challenge"
  },
  {
    "year": 2025,
    "title": "Best Use of Tech, Best Use of Science & Best Mission Concept",
    "org": "NASA Space Apps Challenge",
    "icon": "rocket",
    "image": "nasa-space-apps"
  },
  {
    "year": 2024,
    "title": "1st Runner-up",
    "org": "Tech Triathlon by Rootcode · 100+ teams",
    "icon": "trophy",
    "image": "tech-triathlon"
  },
  {
    "year": 2024,
    "title": "Semi-finalist",
    "org": "IDEALIZE by AIESEC in Moratuwa · 250+ teams",
    "icon": "bulb",
    "image": "idealize"
  }
];
