import type { ExperienceItem } from '../types';

// Leadership and organising roles, shown in the Leadership section (newest first).
// Same shape as experience entries. Show the first 2 bullets; the rest go behind "Show N more".
export const LEADERSHIP_VISIBLE_BULLETS = 2;

export const leadership: ExperienceItem[] = [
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
  },
  {
    "id": "cse40-codex",
    "start": "2025-01",
    "dateLabel": "Jan 2025 – Apr 2025",
    "title": "Event Core Committee Member",
    "org": "CSE40 · University of Moratuwa",
    "location": null,
    "intro": null,
    "bullets": [
      "Planned and managed the competition CodeX."
    ],
    "tags": []
  },
  {
    "id": "aiesec-ogv-vd",
    "start": "2025-01",
    "dateLabel": "Jan 2025 – Jul 2025",
    "title": "Value Delivery Team Leader",
    "org": "OGV · AIESEC in Colombo South",
    "location": null,
    "intro": null,
    "bullets": [],
    "tags": []
  }
];
