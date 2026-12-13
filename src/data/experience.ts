import type { ExperienceItem } from '../types';

// Professional experience only (internships / jobs). Leadership roles live in leadership.ts.
// Rendered in this order (sorted by start date) on ONE vertical timeline.
// Show the first 2 bullets; the rest go behind a "Show N more" toggle.
export const EXPERIENCE_VISIBLE_BULLETS = 2;

export const experience: ExperienceItem[] = [
  {
    "id": "choreo-labs",
    "start": "2025-11",
    "dateLabel": "Nov 2025 – May 2026",
    "title": "Software Engineer Intern",
    "org": "Choreo Labs (formerly WSO2)",
    "location": "Colombo, Sri Lanka",
    "intro": null,
    "bullets": [
      "Re-architected push notifications in WSO2 Identity Server and Asgardeo to support concurrent multi-provider delivery.",
      "Integrated AWS SNS to orchestrate Baidu, ADM and WNS delivery channels, addressing regional and platform-specific restrictions.",
      "Designed and developed a modular Flutter SDK for push-based multi-factor authentication and device registration.",
      "Built an extensible provider architecture and a reference application demonstrating secure one-tap verification."
    ],
    "tags": [
      "Java",
      "AWS SNS",
      "Dart",
      "Flutter",
      "Identity & Access Management"
    ]
  }
];
