import type { Lang } from '../i18n/ui';

export type Project = {
  name: string;
  url: string;
  stack: string;
  description: Record<Lang, string>;
};

// Same projects, one-line descriptions and stacks as the GitHub profile README (DevopsAbdel/DevopsAbdel).
export const projects: Project[] = [
  {
    name: 'WarshaLink',
    url: 'https://github.com/DevopsAbdel/WarshaLink',
    stack: 'Laravel 12, Filament',
    description: {
      en: 'Building-site app: purchase approvals, delivery checks, GPS clock-in',
      fr: 'Application de chantier : validation des achats, contrôle des livraisons, pointage GPS',
      ar: 'تطبيق للأوراش: الموافقة على المشتريات، مراقبة التسليمات، تسجيل الحضور عبر GPS',
    },
  },
  {
    name: 'Notybooklm',
    url: 'https://github.com/DevopsAbdel/Notybooklm',
    stack: 'TypeScript, WXT',
    description: {
      en: 'NotebookLM extension: bulk URL import, local library, saved prompts',
      fr: 'Extension NotebookLM : import groupé d’URL, bibliothèque locale, prompts enregistrés',
      ar: 'إضافة لـ NotebookLM: استيراد الروابط دفعة واحدة، مكتبة محلية، أوامر محفوظة',
    },
  },
  {
    name: 'ComptaFolders',
    url: 'https://github.com/DevopsAbdel/ComptaFolders',
    stack: 'PowerShell',
    description: {
      en: 'Windows app that builds accounting client folders',
      fr: 'Application Windows qui crée les dossiers clients comptables',
      ar: 'تطبيق Windows ينشئ مجلدات العملاء المحاسبية',
    },
  },
  {
    name: 'ExtensionSync',
    url: 'https://github.com/DevopsAbdel/ExtensionSync',
    stack: 'JavaScript, MV3',
    description: {
      en: 'Export, import and sync browser extensions',
      fr: 'Exporter, importer et synchroniser les extensions du navigateur',
      ar: 'تصدير إضافات المتصفح واستيرادها ومزامنتها',
    },
  },
  {
    name: 'scripts-hub',
    url: 'https://github.com/DevopsAbdel/scripts-hub',
    stack: 'PowerShell, Pester',
    description: {
      en: 'Audit modules for Windows, AD, Microsoft 365 and Azure',
      fr: 'Modules d’audit pour Windows, AD, Microsoft 365 et Azure',
      ar: 'وحدات تدقيق لـ Windows وAD وMicrosoft 365 وAzure',
    },
  },
];
