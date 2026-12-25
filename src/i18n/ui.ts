export const languages = {
  en: 'English',
  fr: 'Français',
  ar: 'العربية',
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = 'en';

export const ui = {
  en: {
    'site.name': 'Abdeljalil Rihana',
    'site.description':
      'Accountant turned developer in Casablanca, building automation and internal tools for accounting, operations and e-commerce teams.',
    'nav.home': 'Home',
    'nav.projects': 'Projects',
    'nav.links': 'Links',
    'nav.label': 'Main navigation',
    'lang.label': 'Language',
    'home.title': 'Accountant turned developer',
    'home.intro':
      'I am based in Casablanca. I build automation and internal tools for accounting, operations and e-commerce teams.',
    'home.background.title': 'Background',
    'home.background.body':
      'Senior accountant (Moroccan CGNC/DGI). Master in Public Governance, Audit & Human Development.',
    'home.stack.title': 'Stack',
    'home.stack.body': 'PowerShell · TypeScript/React · PHP/Laravel + Filament · Astro',
    'home.languages.title': 'Languages',
    'home.languages.body': 'English · Français · العربية',
    'home.cta': 'See selected projects',
    'projects.title': 'Selected projects',
    'projects.intro': 'A few things I have built. Source code is on GitHub.',
    'projects.stack': 'Stack',
    'projects.source': 'Source on GitHub',
    'links.title': 'Links',
    'links.intro': 'Ways to reach me. More are on the way.',
    'links.website': 'Website',
    'links.linkedin': 'LinkedIn',
    'links.email': 'Email',
    'links.soon': 'coming soon',
    'footer.rights': 'Abdeljalil Rihana. Casablanca, Morocco.',
  },
  fr: {
    'site.name': 'Abdeljalil Rihana',
    'site.description':
      "Comptable devenu développeur à Casablanca. Je crée des outils d'automatisation et des outils internes pour les équipes comptabilité, opérations et e-commerce.",
    'nav.home': 'Accueil',
    'nav.projects': 'Projets',
    'nav.links': 'Liens',
    'nav.label': 'Navigation principale',
    'lang.label': 'Langue',
    'home.title': 'Comptable devenu développeur',
    'home.intro':
      "Je suis basé à Casablanca. Je crée des outils d'automatisation et des outils internes pour les équipes comptabilité, opérations et e-commerce.",
    'home.background.title': 'Parcours',
    'home.background.body':
      'Comptable senior (CGNC/DGI, Maroc). Master en Gouvernance publique, Audit et Développement humain.',
    'home.stack.title': 'Technologies',
    'home.stack.body': 'PowerShell · TypeScript/React · PHP/Laravel + Filament · Astro',
    'home.languages.title': 'Langues',
    'home.languages.body': 'English · Français · العربية',
    'home.cta': 'Voir les projets',
    'projects.title': 'Projets choisis',
    'projects.intro': 'Quelques réalisations. Le code source est sur GitHub.',
    'projects.stack': 'Technologies',
    'projects.source': 'Code source sur GitHub',
    'links.title': 'Liens',
    'links.intro': "Pour me joindre. D'autres liens arrivent.",
    'links.website': 'Site web',
    'links.linkedin': 'LinkedIn',
    'links.email': 'E-mail',
    'links.soon': 'bientôt disponible',
    'footer.rights': 'Abdeljalil Rihana. Casablanca, Maroc.',
  },
  ar: {
    'site.name': 'عبد الجليل ريحانة',
    'site.description':
      'محاسب تحول إلى مطور في الدار البيضاء، أبني أدوات أتمتة وأدوات داخلية لفرق المحاسبة والعمليات والتجارة الإلكترونية.',
    'nav.home': 'الرئيسية',
    'nav.projects': 'المشاريع',
    'nav.links': 'الروابط',
    'nav.label': 'القائمة الرئيسية',
    'lang.label': 'اللغة',
    'home.title': 'محاسب تحول إلى مطور',
    'home.intro':
      'أقيم في الدار البيضاء. أبني أدوات أتمتة وأدوات داخلية لفرق المحاسبة والعمليات والتجارة الإلكترونية.',
    'home.background.title': 'المسار',
    'home.background.body':
      'محاسب أول وفق المدونة العامة للتطبيع المحاسبي والمديرية العامة للضرائب بالمغرب. ماستر في الحكامة العمومية والتدقيق والتنمية البشرية.',
    'home.stack.title': 'التقنيات',
    'home.stack.body': 'PowerShell · TypeScript/React · PHP/Laravel + Filament · Astro',
    'home.languages.title': 'اللغات',
    'home.languages.body': 'English · Français · العربية',
    'home.cta': 'عرض المشاريع',
    'projects.title': 'مشاريع مختارة',
    'projects.intro': 'بعض ما أنجزته. الشيفرة المصدرية متاحة على GitHub.',
    'projects.stack': 'التقنيات',
    'projects.source': 'الشيفرة على GitHub',
    'links.title': 'الروابط',
    'links.intro': 'طرق التواصل معي. روابط أخرى قريبا.',
    'links.website': 'الموقع',
    'links.linkedin': 'LinkedIn',
    'links.email': 'البريد الإلكتروني',
    'links.soon': 'قريبا',
    'footer.rights': 'عبد الجليل ريحانة. الدار البيضاء، المغرب.',
  },
} as const;

export type UiKey = keyof (typeof ui)['en'];
