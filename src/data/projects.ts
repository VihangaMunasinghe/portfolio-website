import type { Project, ProjectFilter } from '../types';

// Source of truth for the Works section and /projects/[slug] pages.
// `art` selects the animated line-art SVG (see docs/design/sections/Works.dc.html).
// `links` is empty until public repo/demo URLs are available.

export const projectFilters: ProjectFilter[] = [
  { id: 'all', label: 'All' },
  { id: 'ai', label: 'AI & Data' },
  { id: 'sec', label: 'Identity & Security' },
  { id: 'app', label: 'Full-stack & Mobile' },
];

/** Cards shown before "Show more": 6 on desktop, 3 on mobile (<=760px). */
export const VISIBLE_PROJECTS = { desktop: 6, mobile: 3 };

export const projects: Project[] = [
  {
    "slug": "croptimum",
    "art": "edge",
    "title": "Croptimum",
    "subtitle": "An Adaptive Edge-Cloud Multi-Agent Framework for Multimodal Reasoning and Conflict Resolution with Explainability",
    "category": "AI & Data",
    "year": "2026",
    "badge": "In Progress",
    "filters": [
      "ai"
    ],
    "summary": "Edge-cloud multi-agent framework for precision agriculture with explainable decisions.",
    "description": "An adaptive multi-agent framework for precision agriculture, combining intelligent task orchestration and explainable decision-making across edge and cloud environments.",
    "period": "February 2026 – Present",
    "overview": [
      "Croptimum is an adaptive multi-agent framework designed to address complex agricultural problems through intelligent collaboration and resource-aware computing. It explores how tasks can be distributed between edge devices and cloud infrastructure while maintaining explainable decision-making.",
      "The system incorporates specialized agents and a graph-based explainability approach, alongside a conflict-resolution mechanism to handle disagreements between agents."
    ],
    "highlightsLabel": "Highlights",
    "highlights": [
      "Designed a multi-agent system architecture for collaborative intelligent decision-making.",
      "Developing adaptive task orchestration between edge devices and cloud infrastructure.",
      "Developed a cloud-based Soil Agent.",
      "Working on a novel conflict-resolution mechanism for resolving disagreements between agents.",
      "Incorporated explainability into the agent workflow to make decisions more transparent.",
      "Evaluated in the context of precision agriculture."
    ],
    "contribution": "Designed and implemented the multi-agent system architecture, including the cloud-based Soil Agent. Worked on the overall full-stack architecture and cloud deployment, and contributed to the explainability framework. Edge-cloud orchestration is currently under development.",
    "domains": [
      "Multi-Agent Systems",
      "Agentic AI",
      "Explainable AI (XAI)",
      "Edge-Cloud Computing",
      "Precision Agriculture",
      "Multimodal AI"
    ],
    "stack": [
      "LangGraph",
      "FastAPI",
      "Flutter",
      "PostgreSQL",
      "Qdrant",
      "AWS"
    ],
    "cardTags": [
      "LangGraph",
      "FastAPI",
      "Qdrant",
      "AWS"
    ],
    "links": []
  },
  {
    "slug": "wso2-multi-provider-push",
    "art": "push",
    "title": "Multi-Provider Push Notifications for WSO2 Identity Server",
    "subtitle": null,
    "category": "Identity & Security",
    "year": "2026",
    "badge": "WSO2",
    "filters": [
      "sec"
    ],
    "summary": "Multi-provider push notifications for WSO2 Identity Server, delivered via AWS SNS.",
    "description": "Re-architected push notifications to support concurrent providers and integrated AWS SNS to extend notification delivery through Baidu, ADM and WNS.",
    "period": "January 2026 – March 2026",
    "overview": [
      "A multi-provider push notification architecture for WSO2 Identity Server and Asgardeo, designed to eliminate dependency on a single notification provider and extend delivery capabilities across different platforms and regions."
    ],
    "highlightsLabel": "Highlights",
    "highlights": [
      "Refactored the push notification architecture to support multiple providers concurrently.",
      "Integrated AWS Simple Notification Service (SNS) as an enterprise notification provider.",
      "Enabled orchestration of Baidu, ADM and WNS delivery channels.",
      "Addressed regional and platform-specific delivery restrictions, including limitations affecting China.",
      "Designed a dynamic device-mapping mechanism to select the appropriate provider for each device."
    ],
    "contribution": "Led the architectural refactoring for concurrent multi-provider support, implemented the AWS SNS integration and designed the dynamic device-mapping system.",
    "domains": [
      "Identity & Access Management",
      "Push Notifications",
      "Cloud Integration"
    ],
    "stack": [
      "Java",
      "AWS SNS"
    ],
    "cardTags": [
      "Java",
      "AWS SNS"
    ],
    "links": []
  },
  {
    "slug": "flutter-push-auth-sdk",
    "art": "auth",
    "title": "Flutter Push Auth SDK for WSO2 Asgardeo",
    "subtitle": null,
    "category": "Mobile",
    "year": "2026",
    "badge": "WSO2",
    "filters": [
      "sec",
      "app"
    ],
    "summary": "A modular Flutter SDK for push-based MFA and one-tap device verification.",
    "description": "A modular Flutter SDK that simplifies push-based multi-factor authentication and device registration, accompanied by a reference application for one-tap verification.",
    "period": "March 2026 – May 2026",
    "overview": [
      "Designed and developed a modular, layered Flutter SDK for WSO2 Identity Server and Asgardeo, abstracting the complexities of push-based MFA and device registration for mobile application developers."
    ],
    "highlightsLabel": "Highlights",
    "highlights": [
      "Designed a facade-based Singleton API covering device registration, progressive enrolment, push parsing and token handling.",
      "Built a decoupled and extensible provider architecture using the Builder design pattern.",
      "Enabled flexible configuration of storage, transport and metadata providers.",
      "Developed a reference Flutter application demonstrating secure one-tap verification flows."
    ],
    "contribution": "Responsible for the complete SDK package design and implementation, from the public API and internal architecture to the reference application.",
    "domains": [
      "Mobile Security",
      "Multi-Factor Authentication",
      "SDK Design"
    ],
    "stack": [
      "Dart",
      "Flutter"
    ],
    "cardTags": [
      "Dart",
      "Flutter"
    ],
    "links": []
  },
  {
    "slug": "doclinic",
    "art": "clinic",
    "title": "Doclinic.lk",
    "subtitle": null,
    "category": "Full-stack",
    "year": "2025",
    "badge": "SaaS",
    "filters": [
      "app"
    ],
    "summary": "Clinic management SaaS for appointments, records, billing and prescriptions.",
    "description": "A clinic management platform bringing appointments, patient records, inventory, billing and prescriptions together in one system, with flexible role-based access control.",
    "period": "July 2025 – January 2026",
    "overview": [
      "Doclinic.lk is a full-stack SaaS application designed to simplify clinic operations by bringing essential administrative and patient management processes into one platform.",
      "It provides doctors and clinic employees with a centralized system to manage appointments, medical records, inventory, billing and prescriptions."
    ],
    "highlightsLabel": "Highlights",
    "highlights": [
      "Implemented dynamic role-based access control, allowing roles to be created and permissions assigned to employees.",
      "Designed a responsive interface for doctors and patients to access medical information and schedules.",
      "Developed modules covering appointments, patient records, inventory, billing and prescriptions.",
      "Designed the application for cost-effective VPS deployment, with plans for migration to AWS."
    ],
    "contribution": "Worked on database design, prescription management, patient management, employee and role management, authentication and authorization.",
    "domains": [
      "Healthcare Technology",
      "SaaS",
      "Clinic Management",
      "Full-stack Development",
      "Role-Based Access Control"
    ],
    "stack": [
      "Next.js",
      "PostgreSQL",
      "Prisma",
      "NextAuth",
      "AWS"
    ],
    "cardTags": [
      "Next.js",
      "PostgreSQL",
      "Prisma",
      "NextAuth"
    ],
    "links": [
      {
        "label": "Visit website",
        "url": "https://app.doclinic.lk"
      }
    ]
  },
  {
    "slug": "automatic-mcq-grader",
    "art": "mcq",
    "title": "Automatic MCQ Grader",
    "subtitle": null,
    "category": "AI & Data",
    "year": "2025",
    "badge": "Computer Vision",
    "filters": [
      "ai"
    ],
    "summary": "Grades MCQ sheets from phone or scanner photos with computer vision and OCR.",
    "description": "An automated MCQ grading system that processes answer sheets from phone or scanner images using computer vision and OCR, eliminating the need for expensive OMR hardware.",
    "period": "July 2025 – November 2025",
    "overview": [
      "An automated assessment system that grades multiple-choice bubble sheets using computer vision and OCR techniques. It is designed to work with images captured using mobile phones or standard scanners, accommodating varying image quality and real-world conditions."
    ],
    "highlightsLabel": "Highlights",
    "highlights": [
      "Implemented bubble-grid detection using OpenCV.",
      "Integrated handwritten index-number recognition into the grading workflow.",
      "Developed a web portal for uploading templates, answer sheets and marking schemes.",
      "Supported batch processing and result visualization.",
      "Generated CSV results, annotated answer sheets and performance analytics.",
      "Used a microservice architecture and evaluated performance using precision, recall, F1-score and OCR accuracy."
    ],
    "contribution": "Developed the automatic template configuration mechanism using OpenCV and Python and contributed to the web frontend.",
    "domains": [
      "Computer Vision",
      "OCR",
      "Document AI",
      "Automated Assessment"
    ],
    "stack": [
      "Python",
      "OpenCV",
      "Next.js"
    ],
    "cardTags": [
      "Python",
      "OpenCV",
      "Next.js"
    ],
    "links": []
  },
  {
    "slug": "threat-detection-system",
    "art": "threat",
    "title": "Intelligent Cybersecurity Threat Detection System",
    "subtitle": null,
    "category": "AI & Security",
    "year": "2025",
    "badge": "SIEM",
    "filters": [
      "ai",
      "sec"
    ],
    "summary": "ML-driven SIEM for intrusion, phishing and malware detection on the cloud.",
    "description": "A SIEM platform integrating machine-learning-driven intrusion, phishing and malware detection, with threat intelligence visualization and cloud deployment.",
    "period": "April 2025 – June 2025",
    "overview": [
      "A cybersecurity monitoring platform integrating multiple machine-learning-driven subsystems to identify and analyze potential security threats. The system combines intrusion detection, phishing detection, malware analysis and threat intelligence visualization."
    ],
    "highlightsLabel": "Highlights",
    "highlights": [
      "Integrated machine-learning subsystems for intrusion, phishing and malware detection.",
      "Developed threat intelligence visualization using Python and the ELK Stack.",
      "Integrated Kafka for data streaming and processing.",
      "Deployed the platform using Kubernetes and Google Cloud Platform."
    ],
    "contribution": "Contributed to almost every aspect of the monitoring dashboard, including its development and visualization components.",
    "domains": [
      "Cybersecurity",
      "SIEM",
      "Machine Learning",
      "Threat Intelligence"
    ],
    "stack": [
      "Python",
      "TensorFlow",
      "Kafka",
      "ELK Stack",
      "Kubernetes",
      "GCP"
    ],
    "cardTags": [
      "Kafka",
      "ELK Stack",
      "Kubernetes",
      "GCP"
    ],
    "links": []
  },
  {
    "slug": "freshpick",
    "art": "fresh",
    "title": "FreshPick",
    "subtitle": null,
    "category": "Full-stack & Mobile",
    "year": "2024",
    "badge": "IDEALIZE 2024 Semi-finalist",
    "filters": [
      "app"
    ],
    "summary": "A local marketplace for surplus homegrown produce, built to cut food waste.",
    "description": "A mobile marketplace connecting households with surplus homegrown produce to nearby consumers, promoting sustainable living and reducing food waste.",
    "period": "May 2024 – August 2024",
    "overview": [
      "FreshPick was an independently initiated project developed by a five-member team for IDEALIZE 2024, where we advanced to the semi-final stage.",
      "The platform connects households with nearby consumers, making it easier to share and purchase surplus homegrown produce while encouraging sustainable consumption and reducing food waste."
    ],
    "highlightsLabel": "Highlights",
    "highlights": [
      "Developed a location-based marketplace for listing and discovering homegrown produce.",
      "Implemented real-time listings and user authentication.",
      "Integrated FreshPay, an in-app payment system.",
      "Designed the application to encourage community participation and sustainable living."
    ],
    "contribution": "Initiated the project and brought together a five-member team. Led the team, designed the database and project structure, implemented authentication and contributed to UI design and development.",
    "domains": [
      "Mobile Development",
      "Marketplace Applications",
      "Sustainable Technology",
      "Location-Based Services"
    ],
    "stack": [
      "Flutter",
      "GetX",
      "Firebase Authentication",
      "Firestore",
      "Firebase Storage"
    ],
    "cardTags": [
      "Flutter",
      "GetX",
      "Firebase"
    ],
    "links": []
  },
  {
    "slug": "paradise-sri-lanka",
    "art": "paradise",
    "title": "Paradise Sri Lanka",
    "subtitle": null,
    "category": "Full-stack & Mobile",
    "year": "2024",
    "badge": "Tech Triathlon 2024 · 1st Runner-up",
    "filters": [
      "app"
    ],
    "summary": "A travel platform concept with AI trip planning, e-Visa and digital passes.",
    "description": "A tourism platform concept designed to enhance the Sri Lankan travel experience through personalized travel planning, digital services and interactive experiences.",
    "period": "September 2024",
    "overview": [
      "Paradise Sri Lanka was developed as a competition project for Tech Triathlon 2024. The proposed platform aimed to bring multiple tourism services together, offering travellers a more convenient and personalized experience."
    ],
    "highlightsLabel": "Proposed features",
    "highlights": [
      "AI-powered personalized trip planner.",
      "Automated e-Visa processing.",
      "Personalized digital travel passes.",
      "Real-time chatbot assistant.",
      "Interactive administration dashboard.",
      "AR-based digital souvenirs."
    ],
    "contribution": "Worked on database design, authentication and authorization, UI design, and chatbot frontend development.",
    "domains": [
      "Travel Technology",
      "Mobile Applications",
      "Tourism",
      "AI-powered Applications"
    ],
    "stack": [
      "Flutter",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Python"
    ],
    "cardTags": [
      "Flutter",
      "Node.js",
      "PostgreSQL",
      "Python"
    ],
    "links": []
  }
];
