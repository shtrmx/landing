export type StackTier = 'core' | 'secondary' | 'extra';

export interface StackDomain {
  id: 'back' | 'devops' | 'infra' | 'front' | 'llm';
  tier: StackTier;
  title: string;
  technologies: string[];
  details: string[];
}

export interface SocialLinkItem {
  id: 'telegram' | 'github' | 'leetcode' | 'tiktok' | 'email';
  name: string;
  handle: string;
  url: string;
}

export const SEO_COPY = {
  title: '@shtrmx — Mihail Konstantinov',
  description:
    'Personal site of Mihail Konstantinov (@shtrmx): Python & FastAPI backend, Docker infrastructure, PostgreSQL, Redis, Nginx, Vue & Nuxt frontend.',
};

export const UI_COPY = {
  name: 'Mihail Konstantinov',
  handle: '@shtrmx',
  heroHeadline: 'Mihail Konstantinov',
  heroLead: 'I build the backend, run the servers, and ship the UI.',
  primaryCta: 'Message on Telegram',
  secondaryCta: 'My stack',
  nav: {
    about: 'About',
    stack: 'Stack',
    links: 'Links',
  },
  about: {
    title: 'About',
    lead: "I'm a backend developer who likes owning the whole stack, from the first line of code to the machine it runs on.",
    paragraphs: [
      "Most of my work is async Python: FastAPI, SQLAlchemy, Redis, S3 storage through aioboto3, and the full JWT/JWKS auth lifecycle. I don't hand my services over to someone else's infrastructure. I run my own: Docker, GitHub Actions, PostgreSQL, S3 and SeaweedFS, Nginx, a mail server with Mailpit, and Sentry with RustTrack to catch whatever breaks.",
      "When a project needs a face, I build it with Vue, Nuxt, TypeScript and Tailwind, using Shadcn, Reka UI, DaisyUI, Vue Flow and Driver.js. I also wire LLM tools into real workflows, where they save time and don't just make a good demo.",
    ],
  },
  sections: {
    stackTitle: 'Stack',
    socialTitle: 'Links',
  },
  drawer: {
    stackListLabel: 'Technologies',
    highlightsLabel: 'In Production',
    close: 'Close',
  },
  actions: {
    skipIntro: 'Skip',
    themeDark: 'Dark mode',
    themeLight: 'Light mode',
  },
};

export const STACK_DOMAINS: StackDomain[] = [
  {
    id: 'back',
    tier: 'core',
    title: 'Back',
    technologies: ['FastAPI', 'SQLAlchemy', 'Redis', 'aioboto3', 'JWT', 'JWKS'],
    details: [
      'Async Python APIs built on FastAPI and SQLAlchemy',
      'Redis for sessions, caching, queues, and rate limiting',
      'Non-blocking S3 storage operations via aioboto3',
      'Full JWT and JWKS authentication lifecycle with key rotation and verification',
    ],
  },
  {
    id: 'infra',
    tier: 'core',
    title: 'Infra',
    technologies: [
      'PostgreSQL',
      'Redis',
      'Nginx',
      'AWS S3',
      'SeaweedFS',
      'Mailpit',
      'Sentry',
      'RustTrack',
      'Mailserver',
    ],
    details: [
      'PostgreSQL and Redis provisioning and tuning',
      'Object storage on AWS S3 and self-hosted SeaweedFS',
      'Mail infrastructure: production Mailserver paired with Mailpit',
      'Error tracking with Sentry and RustTrack, edge routing via Nginx',
    ],
  },
  {
    id: 'devops',
    tier: 'core',
    title: 'DevOps',
    technologies: ['Docker', 'GitHub Actions', 'CI/CD'],
    details: [
      'Multi-stage Docker builds and reproducible Docker Compose environments',
      'Automated build, check, and deployment pipelines with GitHub Actions',
      'Automation scripts and day-to-day server utilities',
    ],
  },
  {
    id: 'front',
    tier: 'secondary',
    title: 'Front',
    technologies: [
      'Vue',
      'Nuxt',
      'TypeScript',
      'Tailwind CSS',
      'Shadcn',
      'Reka UI',
      'DaisyUI',
      'Axios',
      'Vue Flow',
      'Driver.js',
    ],
    details: [
      'Typed Vue 3 and Nuxt applications with TypeScript',
      'Composable UI systems with Tailwind CSS, Shadcn, Reka UI, and DaisyUI',
      'Axios API clients with clean token refresh interceptors',
      'Interactive node graphs via Vue Flow and guided tours via Driver.js',
    ],
  },
  {
    id: 'llm',
    tier: 'extra',
    title: 'LLM Tools',
    technologies: ['LLM Tooling', 'API Integrations', 'Workflows'],
    details: [
      'Practical integration of LLM tools and APIs into backend workflows',
      'Using LLM tooling for engineering automation and rapid prototyping',
    ],
  },
];

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'telegram',
    name: 'Telegram',
    handle: '@sht0rmx',
    url: 'https://t.me/sht0rmx',
  },
  {
    id: 'github',
    name: 'GitHub',
    handle: 'github.com/shtrmx',
    url: 'https://github.com/shtrmx',
  },
  {
    id: 'leetcode',
    name: 'LeetCode',
    handle: 'u/shtrmx',
    url: 'https://leetcode.com/u/shtrmx',
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    handle: '@shtrmx',
    url: 'https://www.tiktok.com/@shtrmx',
  },
  {
    id: 'email',
    name: 'Email',
    handle: 'mail@sht0rmx.ru',
    url: 'mailto:mail@sht0rmx.ru',
  },
];
