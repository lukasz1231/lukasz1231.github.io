export interface LocalizedText {
  pl: string;
  en: string;
}

export interface FactItem {
  value: LocalizedText;
  label: LocalizedText;
}

export interface OtherProjectItem {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  tags: string[];
  githubUrl: string | null;
  liveUrl: string | null;
}

export interface SkillGroup {
  id: 'backend' | 'cloud' | 'network';
  title: LocalizedText;
  items: LocalizedText[];
}

export interface TimelineItem {
  id: string;
  kind: 'experience' | 'education';
  period: LocalizedText;
  title: LocalizedText;
  organization: string;
  location: LocalizedText;
  summary: LocalizedText;
  details: {
    pl: string[];
    en: string[];
  };
  linkUrl: string | null;
  linkLabel: LocalizedText | null;
}

export interface CertificateItem {
  id: string;
  title: LocalizedText;
  issuer: string;
  note: LocalizedText;
  verifyUrl: string | null;
}

export interface MikrotikLabsConfig {
  enabled: boolean;
  title: LocalizedText;
  description: LocalizedText;
  items: {
    pl: string[];
    en: string[];
  };
}

export interface SiteConfig {
  name: string;
  brandMark: string;
  role: string;
  siteUrl: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  locationShort: LocalizedText;
  defaultOgImage: string;
  cvAvailable: boolean;
  cvPaths: {
    pl: string;
    en: string;
  };
  facts: FactItem[];
  otherProjects: OtherProjectItem[];
  skills: SkillGroup[];
  mikrotikLabs: MikrotikLabsConfig;
  timeline: TimelineItem[];
  certificates: CertificateItem[];
}

export const siteConfig: SiteConfig = {
  name: 'Łukasz Kucikowicz',
  brandMark: 'lkucikowicz',
  role: 'Junior Backend Developer (.NET / C#)',
  siteUrl: 'https://lukasz1231.github.io',
  email: 'lkucikowicz@gmail.com',
  githubUrl: 'https://github.com/lukasz1231',
  linkedinUrl: 'https://www.linkedin.com/in/%C5%82ukasz-kucikowicz-458b18443/',
  locationShort: {
    pl: 'Białystok / Warszawa',
    en: 'Białystok / Warsaw',
  },
  defaultOgImage: '/og-image.png',

  // Zmień na true dopiero po wrzuceniu obu plików PDF do katalogu public/cv/
  cvAvailable: false,
  cvPaths: {
    pl: '/cv/CV-Lukasz-Kucikowicz-PL.pdf',
    en: '/cv/CV-Lukasz-Kucikowicz-EN.pdf',
  },

  facts: [
    {
      value: {
        pl: 'lightcandle.pl',
        en: 'lightcandle.pl',
      },
      label: {
        pl: 'Wdrożony komercyjny sklep B2C (backend + integracje)',
        en: 'Commercial B2C store in production (backend & integrations)',
      },
    },
    {
      value: {
        pl: 'Staż .NET / AI',
        en: '.NET / AI Internship',
      },
      label: {
        pl: 'Workai - chatbot MS Teams z Entra ID',
        en: 'Workai - MS Teams bot with Entra ID',
      },
    },
    {
      value: {
        pl: 'Politechnika Białostocka',
        en: 'Bialystok Univ. of Tech.',
      },
      label: {
        pl: 'Informatyka, VII semestr (studia inżynierskie)',
        en: 'Computer Science, 7th semester (B.Sc. in progress)',
      },
    },
    {
      value: {
        pl: 'Angielski C1',
        en: 'English C1',
      },
      label: {
        pl: 'Swobodna praca z dokumentacją i komunikacja',
        en: 'Confident with technical docs and team communication',
      },
    },
  ],

  otherProjects: [
    {
      id: 'mvc-ecommerce',
      title: {
        pl: 'Aplikacja webowa e-commerce (ASP.NET MVC)',
        en: 'E-Commerce Web Application (ASP.NET MVC)',
      },
      description: {
        pl: 'Projekt uczelniany realizujący podstawowe przepływy sklepu internetowego po stronie serwera z relacyjną bazą danych i warstwą Entity Framework.',
        en: 'University project implementing core server-side e-commerce workflows backed by a relational database and Entity Framework.',
      },
      tags: ['C#', 'ASP.NET MVC', 'Entity Framework', 'SQLite / PostgreSQL'],
      githubUrl: null, // TODO: wklej realny link do repo
      liveUrl: null,
    },
    {
      id: 'pantry-app',
      title: {
        pl: 'Aplikacja do zarządzania spiżarnią',
        en: 'Pantry Management App',
      },
      description: {
        pl: 'Projekt uczelniany wspierający ewidencję produktów w domowej spiżarni. Skupiony na prostym interfejsie webowym i organizacji danych po stronie klienta.',
        en: 'University web app for tracking household pantry items, focused on straightforward client-side data handling and a clean interface.',
      },
      tags: ['JavaScript', 'HTML5', 'CSS3'],
      githubUrl: null, // TODO: wklej realny link do repo
      liveUrl: null,
    },
    {
      id: 'frontend-mini-projects',
      title: {
        pl: 'Projekty uczelniane React i Vue',
        en: 'React & Vue Coursework Projects',
      },
      description: {
        pl: 'Mniejsze aplikacje i ćwiczenia front-endowe zrealizowane w ramach zajęć akademickich - budowanie komponentów, obsługa stanu i podstawowe formularze.',
        en: 'Smaller frontend applications built during coursework covering component structure, basic state management, and web forms.',
      },
      tags: ['React', 'Vue', 'JavaScript', 'HTML / CSS'],
      githubUrl: null, // TODO: wklej realny link do repo
      liveUrl: null,
    },
  ],

  skills: [
    {
      id: 'backend',
      title: {
        pl: 'Backend i bazy danych',
        en: 'Backend & Databases',
      },
      items: [
        { pl: 'C#', en: 'C#' },
        { pl: 'ASP.NET Core Web API', en: 'ASP.NET Core Web API' },
        { pl: 'ASP.NET Core MVC', en: 'ASP.NET Core MVC' },
        { pl: 'Entity Framework Core', en: 'Entity Framework Core' },
        { pl: 'ASP.NET Core Identity (2FA)', en: 'ASP.NET Core Identity (2FA)' },
        { pl: 'REST API', en: 'REST API' },
        { pl: 'PostgreSQL', en: 'PostgreSQL' },
        { pl: 'SQLite', en: 'SQLite' },
        { pl: 'SQL', en: 'SQL' },
        { pl: 'Projektowanie baz (UML)', en: 'Database Design (UML)' },
      ],
    },
    {
      id: 'cloud',
      title: {
        pl: 'Chmura, kontenery i systemy',
        en: 'Cloud, Containers & Systems',
      },
      items: [
        { pl: 'Docker (podstawy)', en: 'Docker (basics)' },
        { pl: 'Nginx (podstawy)', en: 'Nginx (basics)' },
        { pl: 'Linux (terminal, administracja)', en: 'Linux (CLI, basic admin)' },
        { pl: 'Azure Entra ID', en: 'Azure Entra ID' },
        { pl: 'Microsoft Bot Framework', en: 'Microsoft Bot Framework' },
        { pl: 'Git', en: 'Git' },
        { pl: 'GitHub', en: 'GitHub' },
        { pl: 'Microsoft 365 (podstawy)', en: 'Microsoft 365 (basics)' },
      ],
    },
    {
      id: 'network',
      title: {
        pl: 'Sieci, bezpieczeństwo i pozostałe',
        en: 'Networking, Security & Other',
      },
      items: [
        { pl: 'SSH', en: 'SSH' },
        { pl: 'DNS', en: 'DNS' },
        { pl: 'DHCP', en: 'DHCP' },
        { pl: 'Konfiguracja routerów', en: 'Router configuration' },
        { pl: 'Bezpieczeństwo sieciowe', en: 'Network security' },
        { pl: 'React / Vue (podstawy)', en: 'React / Vue (basics)' },
        { pl: 'HTML5 / CSS3 / JS', en: 'HTML5 / CSS3 / JS' },
        { pl: 'Python (podstawy)', en: 'Python (basics)' },
        { pl: 'Java (podstawy)', en: 'Java (basics)' },
        { pl: 'C / C++ (podstawy)', en: 'C / C++ (basics)' },
      ],
    },
  ],

  // Pole opcjonalne: ustaw enabled: true i uzupełnij items po zrealizowaniu labów
  mikrotikLabs: {
    enabled: false,
    title: {
      pl: 'Laby MikroTik / RouterOS',
      en: 'MikroTik / RouterOS Labs',
    },
    description: {
      pl: 'Praktyczne scenariusze sieciowe zrealizowane lokalnie.',
      en: 'Hands-on networking labs completed locally.',
    },
    items: {
      pl: [],
      en: [],
    },
  },

  timeline: [
    {
      id: 'lightcandle',
      kind: 'experience',
      period: {
        pl: '02.2026 – 05.2026',
        en: 'Feb 2026 – May 2026',
      },
      title: {
        pl: 'Backend Developer - LightCandle',
        en: 'Backend Developer - LightCandle',
      },
      organization: 'Projekt komercyjny B2C',
      location: {
        pl: 'Zdalnie / produkcja',
        en: 'Remote / production',
      },
      summary: {
        pl: 'Zaprojektowanie i wdrożenie kompletnego backendu działającego sklepu internetowego lightcandle.pl.',
        en: 'Designed and deployed the complete backend for the live B2C online store lightcandle.pl.',
      },
      details: {
        pl: [
          'ASP.NET Core Web API, Entity Framework Core i relacyjna baza PostgreSQL; analiza wymagań oraz diagramy przypadków użycia UML.',
          'Samodzielna integracja z API operatora Apaczka na podstawie niepełnej dokumentacji i mapowanie statusów przesyłek.',
          'Integracja płatności PayU (testy w środowisku sandbox), powiadomienia e-mail i współpraca z frontend developerem.',
          'Środowisko wdrożeniowe oparte o Docker i Nginx.',
        ],
        en: [
          'ASP.NET Core Web API, Entity Framework Core, and PostgreSQL; requirements analysis and UML use-case modeling.',
          'Built a direct Apaczka courier API integration from incomplete documentation, including shipment status mapping.',
          'Integrated PayU payments (sandbox testing), automated email notifications, and coordinated with the frontend developer.',
          'Containerized deployment environment using Docker and Nginx.',
        ],
      },
      linkUrl: 'https://lightcandle.pl/',
      linkLabel: {
        pl: 'lightcandle.pl',
        en: 'lightcandle.pl',
      },
    },
    {
      id: 'workai',
      kind: 'experience',
      period: {
        pl: '08.2025 – 09.2025',
        en: 'Aug 2025 – Sep 2025',
      },
      title: {
        pl: 'Stażysta – AI / .NET Developer',
        en: 'AI / .NET Developer Intern',
      },
      organization: 'Workai',
      location: {
        pl: 'Białystok (stacjonarnie)',
        en: 'Białystok (on-site)',
      },
      summary: {
        pl: 'Samodzielne zaprojektowanie i wytworzenie (pod opieką mentora) chatbota AI dla Microsoft Teams do rejestracji i zarządzania czasem pracy pracowników.',
        en: 'Designed and built (under mentor supervision) an AI chatbot for Microsoft Teams supporting employee time tracking and task logging.',
      },
      details: {
        pl: [
          'Implementacja bota w Microsoft Bot Framework oraz integracja z usługami AI.',
          'Uwierzytelnianie i zarządzanie tożsamością użytkowników poprzez Microsoft Entra ID (Azure AD).',
        ],
        en: [
          'Implemented the bot using Microsoft Bot Framework integrated with AI services.',
          'Configured user authentication and identity management via Microsoft Entra ID (Azure AD).',
        ],
      },
      linkUrl: null,
      linkLabel: null,
    },
    {
      id: 'education-but',
      kind: 'education',
      period: {
        pl: '10.2023 – obecnie',
        en: 'Oct 2023 – present',
      },
      title: {
        pl: 'Informatyka - studia inżynierskie (VII semestr)',
        en: 'B.Sc. in Computer Science (7th semester)',
      },
      organization: 'Politechnika Białostocka',
      location: {
        pl: 'Białystok',
        en: 'Białystok',
      },
      summary: {
        pl: 'Studia inżynierskie w trakcie realizacji pracy dyplomowej (backend aplikacji webowej wspierającej degustację wina).',
        en: 'Engineering degree currently in thesis phase (backend for a wine-tasting web application).',
      },
      details: {
        pl: [
          'Obszary praktyczne ze studiów: programowanie w C#/.NET, relacyjne bazy danych, administracja Linux (terminal) oraz podstawy sieci (SSH, DNS, DHCP, routing).',
        ],
        en: [
          'Coursework focus: C#/.NET development, relational databases, Linux CLI fundamentals, and networking basics (SSH, DNS, DHCP, routing).',
        ],
      },
      linkUrl: null,
      linkLabel: null,
    },
  ],
certificates: [
    {
      id: 'google-ai',
      title: {
        pl: 'Umiejętności Jutra AI - Wykorzystanie AI w rozwoju firmy',
        en: 'Google Umiejętności Jutra AI - AI in Business Growth',
      },
      issuer: 'Google · SGH',
      note: {
        pl: 'Program 5 modułów (22 kursy): fundamenty pracy z generatywną AI i dobór modeli, NotebookLM, budowa agentów AI w n8n oraz zastosowanie AI w Google BigQuery i SQL.',
        en: '5-module program (22 courses) covering generative AI fundamentals and model selection, NotebookLM, building AI agents in n8n, and AI with Google BigQuery & SQL.',
      },
      verifyUrl: null,
    },
    {
      id: 'cybermil',
      title: {
        pl: 'Bezpieczeństwo Systemu Windows (Akademia_CYBER.MIL)',
        en: 'Windows System Security (Akademia_CYBER.MIL)',
      },
      issuer: 'ECSC · 12.2024',
      note: {
        pl: 'Zaświadczenie ukończenia kursu organizowanego przez Eksperckie Centrum Szkolenia Cyberbezpieczeństwa w ramach projektu Akademia_CYBER.MIL (16.12.2024).',
        en: 'Certificate of completion issued by the Expert Cyber Security Training Centre (ECSC) under the Akademia_CYBER.MIL project (Dec 16, 2024).',
      },
      verifyUrl: null,
    },
  ],
};