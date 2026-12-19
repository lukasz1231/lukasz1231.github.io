import { getRelativeLocaleUrl } from 'astro:i18n';

export const locales = ['pl', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'pl';

export interface UIStrings {
  meta: {
    siteTitle: string;
    siteDescription: string;
    caseStudyTitleSuffix: string;
  };
  a11y: {
    skipToContent: string;
    primaryNav: string;
    toggleMenu: string;
    closeMenu: string;
    switchThemeToLight: string;
    switchThemeToDark: string;
    switchLanguage: string;
    externalLinkHint: string;
  };
  nav: {
    projects: string;
    skills: string;
    experience: string;
    contact: string;
  };
  hero: {
    availabilityBadge: string;
    availabilityLocation: string;
    lead: string;
    ctaProjects: string;
    ctaCvDownload: string;
    ctaCvUnavailable: string;
    ctaCvUnavailableHint: string;
  };
  facts: {
    eyebrow: string;
    ariaLabel: string;
  };
  projects: {
    eyebrow: string;
    heading: string;
    subheading: string;
    readCaseStudy: string;
    liveSite: string;
    githubRepo: string;
    privateLabels: {
      'private-commercial': string;
      'private-internship': string;
      'private-thesis': string;
      public: string;
    };
    roleLabel: string;
    otherEyebrow: string;
    otherHeading: string;
    otherSubheading: string;
    noPublicRepo: string;
  };
  caseStudy: {
    backToHome: string;
    metaRole: string;
    metaPeriod: string;
    metaStatus: string;
    metaStack: string;
    diagramEyebrow: string;
    diagramTitle: string;
    nextProject: string;
    allProjects: string;
  };
  skills: {
    eyebrow: string;
    heading: string;
    subheading: string;
  };
  timeline: {
    eyebrow: string;
    heading: string;
    kindExperience: string;
    kindEducation: string;
    certificatesHeading: string;
    certificatesSubheading: string;
    verifyCertificate: string;
  };
  contact: {
    eyebrow: string;
    heading: string;
    description: string;
    availabilityNote: string;
    emailLabel: string;
    copyEmail: string;
    copiedEmail: string;
    copyFallback: string;
    openMailClient: string;
    cvLinkLabel: string;
    cvUnavailableNote: string;
  };
  footer: {
    builtWith: string;
    rights: string;
  };
  notFound: {
    title: string;
    code: string;
    heading: string;
    description: string;
    backHome: string;
  };
}

export const ui: Record<Locale, UIStrings> = {
  pl: {
    meta: {
      siteTitle: 'Łukasz Kucikowicz - Junior Backend Developer (.NET / C#)',
      siteDescription:
        'Portfolio Łukasza Kucikowicza - Junior Backend Developer (.NET / C#). ASP.NET Core, PostgreSQL, integracje API (PayU, Apaczka), Docker, Nginx i podstawy sieci.',
      caseStudyTitleSuffix: 'Case Study - Łukasz Kucikowicz',
    },
    a11y: {
      skipToContent: 'Przejdź do treści głównej',
      primaryNav: 'Nawigacja główna',
      toggleMenu: 'Otwórz menu nawigacji',
      closeMenu: 'Zamknij menu nawigacji',
      switchThemeToLight: 'Przełącz na jasny motyw',
      switchThemeToDark: 'Przełącz na ciemny motyw',
      switchLanguage: 'Switch language to English',
      externalLinkHint: '(otwiera się w nowej karcie)',
    },
    nav: {
      projects: 'Projekty',
      skills: 'Umiejętności',
      experience: 'Doświadczenie',
      contact: 'Kontakt',
    },
    hero: {
      availabilityBadge: 'Dostępny na stanowisko Junior',
      availabilityLocation: 'Białystok / Warszawa',
      lead: 'REST API w ASP.NET Core, relacyjne bazy danych, integracje z zewnętrznymi API oraz podstawy wdrożeń (Docker, Nginx, Linux, sieci).',
      ctaProjects: 'Zobacz projekty',
      ctaCvDownload: 'Pobierz CV (PDF)',
      ctaCvUnavailable: 'CV w PDF (na życzenie)',
      ctaCvUnavailableHint: 'Plik PDF jest w przygotowaniu - napisz na e-mail, aby otrzymać aktualną wersję.',
    },
    facts: {
      eyebrow: 'Fakty',
      ariaLabel: 'Najważniejsze fakty zawodowe',
    },
    projects: {
      eyebrow: '01 / Projekty',
      heading: 'Wybrane case studies',
      subheading:
        'Konkretne realizacje komercyjne, stażowe i inżynierskie - zakres odpowiedzialności, schemat architektury oraz wyzwania techniczne.',
      readCaseStudy: 'Czytaj case study',
      liveSite: 'Wersja live',
      githubRepo: 'Kod na GitHubie',
      privateLabels: {
        'private-commercial': 'Kod prywatny / projekt komercyjny',
        'private-internship': 'Kod prywatny / projekt stażowy',
        'private-thesis': 'Kod prywatny / praca inżynierska',
        public: 'Repozytorium publiczne',
      },
      roleLabel: 'Rola',
      otherEyebrow: '01B / Pozostałe',
      otherHeading: 'Pozostałe projekty uczelniane',
      otherSubheading: 'Mniejsze realizacje utrwalające pracę z MVC, bazami danych i podstawami frontendu.',
      noPublicRepo: 'Repozytorium niepubliczne',
    },
    caseStudy: {
      backToHome: 'Wróć do strony głównej',
      metaRole: 'Rola',
      metaPeriod: 'Okres',
      metaStatus: 'Status',
      metaStack: 'Technologie',
      diagramEyebrow: 'Architektura',
      diagramTitle: 'Schemat przepływu danych i integracji',
      nextProject: 'Następne case study',
      allProjects: 'Wszystkie projekty',
    },
    skills: {
      eyebrow: '02 / Umiejętności',
      heading: 'Technologie i narzędzia',
      subheading: 'Bez sztucznych pasków procentowych - pogrupowane według realnego zastosowania.',
    },
    timeline: {
      eyebrow: '03 / Doświadczenie i edukacja',
      heading: 'Przebieg nauki i doświadczenie IT',
      kindExperience: 'Doświadczenie IT',
      kindEducation: 'Edukacja',
      certificatesHeading: 'Certyfikaty i kursy',
      certificatesSubheading: 'Ukończone szkolenia uzupełniające profil backendowy i infrastrukturalny.',
      verifyCertificate: 'Zobacz potwierdzenie',
    },
    contact: {
      eyebrow: '04 / Kontakt',
      heading: 'Porozmawiajmy o stażu lub roli Junior',
      description:
        'Szukam pierwszej stałej roli lub stażu jako Junior Backend Developer (.NET / C#), opcjonalnie Fullstack lub Junior Administrator IT.',
      availabilityNote:
        'Dostępny w Białymstoku i Warszawie - pełna dyspozycyjność do pracy stacjonarnej, hybrydowej lub zdalnej w obu lokalizacjach.',
      emailLabel: 'Adres e-mail',
      copyEmail: 'Kopiuj e-mail',
      copiedEmail: 'Skopiowano!',
      copyFallback: 'Zaznacz i skopiuj adres ręcznie.',
      openMailClient: 'Napisz wiadomość',
      cvLinkLabel: 'Pobierz CV (PDF)',
      cvUnavailableNote: 'CV w PDF dostępne na życzenie (wyślij krótką wiadomość e-mail).',
    },
    footer: {
      builtWith: 'Zbudowane w Astro',
      rights: 'Wszelkie prawa zastrzeżone.',
    },
    notFound: {
      title: '404 - Nie znaleziono strony | Łukasz Kucikowicz',
      code: 'HTTP 404 - Route not found',
      heading: 'Ta ścieżka nie istnieje',
      description: 'Sprawdź adres URL albo wróć na stronę główną portfolio.',
      backHome: 'Wróć na stronę główną',
    },
  },
  en: {
    meta: {
      siteTitle: 'Łukasz Kucikowicz - Junior Backend Developer (.NET / C#)',
      siteDescription:
        'Portfolio of Łukasz Kucikowicz - Junior Backend Developer (.NET / C#). ASP.NET Core, PostgreSQL, API integrations (PayU, Apaczka), Docker, Nginx, and networking fundamentals.',
      caseStudyTitleSuffix: 'Case Study - Łukasz Kucikowicz',
    },
    a11y: {
      skipToContent: 'Skip to main content',
      primaryNav: 'Primary navigation',
      toggleMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      switchThemeToLight: 'Switch to light theme',
      switchThemeToDark: 'Switch to dark theme',
      switchLanguage: 'Przełącz język na polski',
      externalLinkHint: '(opens in a new tab)',
    },
    nav: {
      projects: 'Projects',
      skills: 'Skills',
      experience: 'Experience',
      contact: 'Contact',
    },
    hero: {
      availabilityBadge: 'Open to Junior roles',
      availabilityLocation: 'Białystok / Warsaw',
      lead: 'REST APIs in ASP.NET Core, relational databases, third-party API integrations, and deployment fundamentals (Docker, Nginx, Linux, networking).',
      ctaProjects: 'View projects',
      ctaCvDownload: 'Download CV (PDF)',
      ctaCvUnavailable: 'CV (PDF on request)',
      ctaCvUnavailableHint: 'PDF version is being prepared - feel free to request it via email.',
    },
    facts: {
      eyebrow: 'Key Facts',
      ariaLabel: 'Key background facts',
    },
    projects: {
      eyebrow: '01 / Projects',
      heading: 'Selected case studies',
      subheading:
        'Commercial, internship, and thesis work - scope of ownership, system architecture diagram, and engineering challenges.',
      readCaseStudy: 'Read case study',
      liveSite: 'Live site',
      githubRepo: 'GitHub repository',
      privateLabels: {
        'private-commercial': 'Private code / commercial project',
        'private-internship': 'Private code / internship project',
        'private-thesis': 'Private code / bachelor thesis',
        public: 'Public repository',
      },
      roleLabel: 'Role',
      otherEyebrow: '01B / Other Work',
      otherHeading: 'Other university projects',
      otherSubheading: 'Smaller builds reinforcing MVC patterns, relational databases, and frontend basics.',
      noPublicRepo: 'Private / coursework repository',
    },
    caseStudy: {
      backToHome: 'Back to home',
      metaRole: 'Role',
      metaPeriod: 'Period',
      metaStatus: 'Status',
      metaStack: 'Tech stack',
      diagramEyebrow: 'Architecture',
      diagramTitle: 'Data flow and external integrations',
      nextProject: 'Next case study',
      allProjects: 'All projects',
    },
    skills: {
      eyebrow: '02 / Skills',
      heading: 'Technologies & tools',
      subheading: 'No arbitrary percentage bars - grouped by practical context.',
    },
    timeline: {
      eyebrow: '03 / Experience & Education',
      heading: 'Engineering background',
      kindExperience: 'IT Experience',
      kindEducation: 'Education',
      certificatesHeading: 'Certificates & training',
      certificatesSubheading: 'Completed courses supporting my backend and infrastructure focus.',
      verifyCertificate: 'View credential',
    },
    contact: {
      eyebrow: '04 / Contact',
      heading: "Let's talk about an internship or Junior role",
      description:
        'Looking for an internship or Junior Backend Developer (.NET / C#) role, or optionally Fullstack / Junior IT Administrator.',
      availabilityNote:
        'Based between Białystok and Warsaw - available for on-site, hybrid, or remote work in both cities.',
      emailLabel: 'Email address',
      copyEmail: 'Copy email',
      copiedEmail: 'Copied!',
      copyFallback: 'Select and copy the email address manually.',
      openMailClient: 'Send an email',
      cvLinkLabel: 'Download CV (PDF)',
      cvUnavailableNote: 'PDF CV available on request - send a short email and I will reply promptly.',
    },
    footer: {
      builtWith: 'Built with Astro',
      rights: 'All rights reserved.',
    },
    notFound: {
      title: '404 - Page not found | Łukasz Kucikowicz',
      code: 'HTTP 404 - Route not found',
      heading: 'This route does not exist',
      description: 'Double-check the URL or head back to the portfolio homepage.',
      backHome: 'Back to homepage',
    },
  },
};

export function useTranslations(locale: Locale): UIStrings {
  return ui[locale];
}

export function getAlternateLocale(locale: Locale): Locale {
  return locale === 'pl' ? 'en' : 'pl';
}

export function getProjectRouteSegment(locale: Locale): string {
  return locale === 'pl' ? 'projekty' : 'projects';
}

export function getHomeUrl(locale: Locale): string {
  return getRelativeLocaleUrl(locale, '');
}

export function getCaseStudyUrl(locale: Locale, routeSlug: string): string {
  return getRelativeLocaleUrl(locale, `${getProjectRouteSegment(locale)}/${routeSlug}`);
}

export function getLocaleFromPathname(pathname: string): Locale {
  return pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'pl';
}