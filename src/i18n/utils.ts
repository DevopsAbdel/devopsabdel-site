import { defaultLang, languages, ui, type Lang, type UiKey } from './ui';

export const langs = Object.keys(languages) as Lang[];

export const isLang = (value: string | undefined): value is Lang =>
  !!value && value in languages;

export const getLangFromUrl = (url: URL): Lang => {
  const [, first] = url.pathname.split('/');
  return isLang(first) ? first : defaultLang;
};

export const useTranslations = (lang: Lang) => (key: UiKey) =>
  ui[lang][key] ?? ui[defaultLang][key];

export const getDir = (lang: Lang): 'rtl' | 'ltr' => (lang === 'ar' ? 'rtl' : 'ltr');

/** Path of the current page without its locale prefix, e.g. "/fr/projects/" -> "/projects/". */
export const stripLang = (pathname: string): string => {
  const [, first, ...rest] = pathname.split('/');
  if (isLang(first) && first !== defaultLang) {
    return '/' + rest.join('/');
  }
  return pathname;
};

/** Localized path for a locale-free path, e.g. ("ar", "/projects/") -> "/ar/projects/". */
export const localizePath = (lang: Lang, path: string): string => {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return lang === defaultLang ? clean : `/${lang}${clean}`;
};

/** Static paths for the non-default locales, used by src/pages/[lang]/*. */
export const otherLangPaths = () =>
  langs.filter((lang) => lang !== defaultLang).map((lang) => ({ params: { lang } }));
