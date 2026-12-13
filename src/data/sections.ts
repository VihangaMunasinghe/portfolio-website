// Section labels, headings and small UI strings. Taken from docs/CONTENT-source.md and the
// design files, kept here so components never hard-code copy.

export const sections = {
  works: {
    label: 'Selected Work',
    heading: 'Projects I’ve built',
    filterGroupLabel: 'Filter projects',
    showLess: 'Show less',
    /** "Show 2 more projects" */
    showMore: (n: number) => `Show ${n} more project${n === 1 ? '' : 's'}`,
    openCard: (title: string) => `Open details: ${title}`,
    /** Screen-reader announcement after filtering. */
    results: (n: number) => `${n} project${n === 1 ? '' : 's'} shown`,
    github: 'More on GitHub',
  },
  modal: {
    close: 'Close project details',
    contribution: 'My contribution',
    domains: 'Domains',
    stack: 'Tech stack',
    previous: 'Previous',
    /** "Next: Croptimum" — long titles are cut at " for " like the design. */
    next: (title: string) => `Next: ${title.split(' for ')[0]}`,
    counter: (i: number, n: number) => `${i} / ${n}`,
    permalink: 'Open project page',
  },
  experience: {
    label: 'Experience',
    heading: 'Where I’ve made an impact',
    showMore: (n: number) => `Show ${n} more`,
    showLess: 'Show less',
  },
  leadership: {
    label: 'Leadership',
    heading: 'Teams and events I’ve led',
    viewPhoto: (n: number, total: number, title: string) => `View photo ${n} of ${total}: ${title}`,
    showMore: (n: number) => `Show ${n} more`,
    showLess: 'Show less',
  },
  stack: {
    label: 'Tech Stack',
    heading: 'Tools I build with',
    expandAll: 'Expand all',
    collapseAll: 'Collapse all',
    count: (n: number) => `${n} tools`,
  },
  recognition: {
    label: 'Recognition',
    heading: 'Publications & Awards',
    publications: 'Publications',
    awards: 'Awards & Achievements',
    viewPhoto: (title: string) => `View photo: ${title}`,
  },
  contact: {
    label: 'Contact',
    heading: 'Let’s connect',
    copyEmail: 'Copy email',
    copied: 'Copied!',
    badgeLabel: 'Email me – open to opportunities',
    rows: { email: 'Email', linkedin: 'LinkedIn', github: 'GitHub' },
  },
  common: {
    downloadCv: 'Download CV',
    letsTalk: 'Let’s talk',
    menu: 'Menu',
    closeMenu: 'Close menu',
    home: 'Vihanga Munasinghe, home',
    backToTop: 'Back to top',
    skipToContent: 'Skip to content',
    primaryNav: 'Primary',
    mobileNav: 'Mobile',
    footerNav: 'Footer',
    photoDialog: 'Photo',
    closePhoto: 'Close photo',
    prevPhoto: 'Previous photo',
    nextPhoto: 'Next photo',
  },
  projectPage: {
    back: 'All projects',
    previous: 'Previous project',
    next: 'Next project',
    pager: 'More projects',
  },
  notFound: {
    title: 'Page not found',
    label: '404',
    heading: 'This page wandered off.',
    body: 'The link may be broken, or the page may have moved.',
    home: 'Back to home',
  },
} as const;
