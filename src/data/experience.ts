import type { ExperienceItem } from '../types';

// Rendered in this order (sorted by start date) on ONE vertical timeline.
// Show the first 2 bullets; the rest go behind a "Show N more" toggle.
export const EXPERIENCE_VISIBLE_BULLETS = 2;

export const experience: ExperienceItem[] = [
  {
    "id": "idealize-2025",
    "start": "2025-03",
    "dateLabel": "Mar 2025 – Sep 2025",
    "title": "Vice President, Technology",
    "org": "IDEALIZE 2025 · AIESEC in Colombo South",
    "location": null,
    "intro": null,
    "bullets": [
      "Planned the technical structure and overall flow of a national innovation competition.",
      "Led technical planning and coordination as part of the organizing committee.",
      "Worked on establishing the technical foundation needed to deliver the competition successfully."
    ],
    "tags": []
  },
  {
    "id": "aiesec-devteam",
    "start": "2025-08",
    "dateLabel": "Aug 2025 – Aug 2026",
    "title": "Technical Lead",
    "org": "</ Dev.Team > · AIESEC Sri Lanka",
    "location": null,
    "intro": "Started as an SRE/DevOps contributor and later transitioned into the Technical Lead role.",
    "bullets": [
      "Worked on cloud platform management, maintenance and operational support for AIESEC Sri Lanka’s internal systems.",
      "Contributed to infrastructure reliability and DevOps-related activities during the first half of the tenure.",
      "Took on technical leadership responsibilities during the second half, guiding the team’s technical work and supporting project delivery."
    ],
    "tags": []
  },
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
  },
  {
    "id": "hit-the-grounds-2026",
    "start": "2026-01",
    "dateLabel": "2026",
    "title": "Program Committee Lead",
    "org": "Hit the Grounds 2026 · University of Moratuwa",
    "location": null,
    "intro": null,
    "bullets": [
      "Led a six-member program committee alongside another committee lead for the annual cricket tournament organized by the Department of Computer Science and Engineering.",
      "Coordinated the tournament program involving 28 teams and more than 50 matches.",
      "Managed match scheduling, tournament rules and cricket equipment arrangements.",
      "Coordinated trophy arrangements, ground and pitch preparation, and umpire handling.",
      "Organized additional entertainment activities, including fun games and fireworks."
    ],
    "tags": []
  }
];
