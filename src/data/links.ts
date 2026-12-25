import type { UiKey } from '../i18n/ui';

export type SiteLink = {
  labelKey: UiKey;
  /** Shown as plain text next to the label. */
  value?: string;
  /** Leave undefined until the link is live, so no broken href is rendered. */
  href?: string;
  comingSoon: boolean;
};

export const links: SiteLink[] = [
  { labelKey: 'links.website', value: 'devopsabdel.com', comingSoon: true },
  { labelKey: 'links.linkedin', comingSoon: true },
  { labelKey: 'links.email', comingSoon: true },
];
