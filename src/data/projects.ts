export interface Project {
  slug: string;
  title: string;
  status: string;
  summary: string;
  role: string;
  stack: string[];
  repoUrl: string;
  liveUrl?: string;
  videoUrl?: string;
}

export const projects: Project[] = [
  {
    slug: 'lightcandle',
    title: 'LightCandle E-Commerce Platform',
    status: 'PRODUCTION • CASE STUDY',
    summary:
      'Designed and deployed a commercial B2C e-commerce backend with asynchronous payment processing, courier tracking synchronization, and containerized production hosting.',
    role: 'Backend architecture, PayU & Apaczka API integrations, Docker/Nginx deployment.',
    stack: ['.NET 10', 'PostgreSQL', 'Hangfire', 'Docker', 'Nginx'],
    repoUrl: 'https://github.com/lukasz1231/lightcandle-architecture-case-study',
    liveUrl: 'https://lightcandle.pl/'
  },
  {
    slug: 'workai-bot',
    title: 'MS Teams Task & Time Tracking Bot',
    status: 'INTERNSHIP • CASE STUDY',
    summary:
      'Internal AI-powered bot built for Microsoft Teams that lets employees log work time and manage tasks through Adaptive Cards, backed by Entra ID sync and GPT-4o mini.',
    role: 'Bot Framework implementation, Entra ID / Graph API integration, AI intent classification.',
    stack: ['.NET 6', 'Entra ID', 'Bot Framework', 'Azure Functions', 'GPT-4o mini'],
    repoUrl: 'https://github.com/lukasz1231/workai-teams-ai-bot-case-study',
    videoUrl: 'https://youtu.be/orO73-8EAoI'
  }
];