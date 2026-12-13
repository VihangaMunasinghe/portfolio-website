import type { SkillGroup } from '../types';

// `icon` = simple-icons slug (npm package `simple-icons`). Some slugs may have been
// renamed/removed in newer simple-icons versions — if one is missing, use the SVG path
// for that tool from docs/design/sections/TechStack.dc.html (const STACK), which holds
// every icon path and brand colour used in the design.
// Indexes of the groups that start expanded. Empty = every group starts collapsed (each
// collapsed row shows an icon preview). Example: [0, 1] opens the first two.
export const SKILLS_OPEN_BY_DEFAULT: number[] = [];

export const skillGroups: SkillGroup[] = [
  {
    "name": "Programming Languages",
    "items": [
      {
        "name": "Python",
        "icon": "python"
      },
      {
        "name": "Java",
        "icon": "openjdk"
      },
      {
        "name": "JavaScript",
        "icon": "javascript"
      },
      {
        "name": "Dart",
        "icon": "dart"
      },
      {
        "name": "C++",
        "icon": "cplusplus"
      },
      {
        "name": "C",
        "icon": "c"
      }
    ]
  },
  {
    "name": "AI & Data",
    "items": [
      {
        "name": "LangGraph",
        "icon": "langgraph"
      },
      {
        "name": "Transformers",
        "icon": "huggingface"
      },
      {
        "name": "TensorFlow",
        "icon": "tensorflow"
      },
      {
        "name": "OpenCV",
        "icon": "opencv"
      },
      {
        "name": "pandas",
        "icon": "pandas"
      },
      {
        "name": "Qdrant",
        "icon": "qdrant"
      }
    ]
  },
  {
    "name": "Web & Mobile",
    "items": [
      {
        "name": "Flutter",
        "icon": "flutter"
      },
      {
        "name": "Next.js",
        "icon": "nextdotjs"
      },
      {
        "name": "React",
        "icon": "react"
      },
      {
        "name": "FastAPI",
        "icon": "fastapi"
      },
      {
        "name": "Node.js",
        "icon": "nodedotjs"
      },
      {
        "name": "Spring Boot",
        "icon": "springboot"
      },
      {
        "name": "Prisma",
        "icon": "prisma"
      }
    ]
  },
  {
    "name": "Databases",
    "items": [
      {
        "name": "PostgreSQL",
        "icon": "postgresql"
      },
      {
        "name": "MySQL",
        "icon": "mysql"
      },
      {
        "name": "SQLite",
        "icon": "sqlite"
      },
      {
        "name": "Firebase",
        "icon": "firebase"
      },
      {
        "name": "Firestore",
        "icon": "firebase"
      }
    ]
  },
  {
    "name": "Cloud & DevOps",
    "items": [
      {
        "name": "AWS",
        "icon": "amazonwebservices"
      },
      {
        "name": "Google Cloud Platform",
        "icon": "googlecloud"
      },
      {
        "name": "Docker",
        "icon": "docker"
      },
      {
        "name": "Kubernetes",
        "icon": "kubernetes"
      },
      {
        "name": "Kafka",
        "icon": "apachekafka"
      },
      {
        "name": "ELK Stack",
        "icon": "elastic"
      },
      {
        "name": "Git",
        "icon": "git"
      },
      {
        "name": "GitHub",
        "icon": "github"
      }
    ]
  }
];
