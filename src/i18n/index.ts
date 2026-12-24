import { de, type Strings } from './de';
import { en } from './en';

export type { Strings };
export type Lang = 'de' | 'en';
export const strings: Record<Lang, Strings> = { de, en };

/** German is the main language and lives at the root. */
export const paths = {
  home: { de: '/', en: '/en/' },
  treatments: { de: '/behandlungen/', en: '/en/treatments/' },
  legalNotice: { de: '/impressum/', en: '/en/legal-notice/' },
  privacy: { de: '/datenschutz/', en: '/en/privacy/' },
} satisfies Record<string, Record<Lang, string>>;
