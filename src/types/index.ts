export interface NavItem { label: string; href: string }

export interface Profile {
  name: string; shortName: string; greeting: string; roles: string[];
  seo: { title: string; description: string };
  about: { label: string; heading: string; paragraph: string; focus: string[]; closing: string };
  location: string; availability: string; email: string;
  links: { github: string; linkedin: string };
  cv: string; photo: string; photoAlt: string;
}

export type ProjectFilterId = 'all' | 'ai' | 'sec' | 'app';
export interface ProjectFilter { id: ProjectFilterId; label: string }

export interface Project {
  slug: string;
  art: 'edge' | 'push' | 'auth' | 'clinic' | 'mcq' | 'threat' | 'fresh' | 'paradise';
  title: string; subtitle: string | null;
  category: string; year: string; badge: string;
  filters: Exclude<ProjectFilterId, 'all'>[];
  summary: string;      // short text on the card
  description: string;  // longer one-paragraph description (meta / project page intro)
  period: string; overview: string[];
  highlightsLabel: string; highlights: string[];
  contribution: string; domains: string[]; stack: string[]; cardTags: string[];
  links: { label: string; url: string }[];
}

export interface ExperienceItem {
  id: string; start: string; dateLabel: string; title: string; org: string;
  location: string | null; intro: string | null; bullets: string[]; tags: string[];
}

export interface SkillItem { name: string; icon: string }
export interface SkillGroup { name: string; items: SkillItem[] }

export interface Publication {
  venue: string; title: string; type: string; meta: string; book: string | null;
  status: 'published' | 'in-press'; url: string | null; highlight: boolean;
}

export interface Achievement {
  year: number; title: string; org: string;
  icon: 'medal' | 'globe' | 'rocket' | 'trophy' | 'bulb';
  /** Photo for this award: the file name WITHOUT extension, from src/assets/competitions/. */
  image?: string;
}
