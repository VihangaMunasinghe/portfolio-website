import type { Profile } from '../types';

export const profile: Profile = {
  name: 'Vihanga Munasinghe',
  shortName: 'Vihanga',
  greeting: 'Hello, I’m a',
  roles: [
    'Software Engineer',
    'AI Engineer',
    'Full-stack Developer',
    'Backend Developer',
    'Mobile Developer',
    'Agentic Systems Developer',
  ],
  seo: {
    title: 'Vihanga Munasinghe | Software Engineer & AI Developer',
    description:
      'Software Engineer specializing in AI and full-stack development. Building intelligent systems, agentic architectures and scalable software solutions.',
  },
  about: {
    label: 'About Me',
    heading: 'Who I Am?',
    // Phrases wrapped in ** are rendered in bronze (font-weight 600).
    paragraph:
      'I enjoy understanding how things work, exploring new ideas and turning complex problems into working solutions. From building **AI-powered systems** and **intelligent agents** to designing **backend architectures** and developing **full-stack applications**, I enjoy working across different areas of software engineering. I’m always looking for opportunities to learn, experiment and build something meaningful.',
    focus: ['AI & Agentic Systems', 'Backend', 'Full-stack', 'Mobile'],
    closing: 'Let’s build something meaningful together.',
  },
  location: 'Sri Lanka',
  availability: 'Open to opportunities',
  email: 'vihangamunasinghe.official@gmail.com',
  links: {
    github: 'https://github.com/VihangaMunasinghe',
    linkedin: 'https://linkedin.com/in/vihangamunasinghe',
  },
  cv: '/docs/Vihanga-Munasinghe-CV.pdf',
  photo: '/images/profile/profile-enhanced.jpg',
  photoAlt: 'Vihanga Munasinghe in a light grey suit, smiling',
};
// Intentionally NOT public: phone number, referees, residential address, GPA / student status.
