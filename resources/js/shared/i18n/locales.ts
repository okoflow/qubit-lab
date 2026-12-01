// Book languages. The first is the primary one: its URLs have no prefix. The list matches resources/data/book.json.
export const LOCALES = [
  "ru",
  "en",
  "ko",
  "he",
] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "ru";

// Each language's name for itself, used as its label in the switcher
export const LOCALE_NAMES: Record<Locale, string> = {
  ru: "Русский",
  en: "English",
  ko: "한국어",
  he: "עברית",
};

// Intl tag: numbers, percentages and time units are formatted by the language's rules
export const LOCALE_TAGS: Record<Locale, string> = {
  ru: "ru-RU",
  en: "en-US",
  ko: "ko-KR",
  he: "he-IL",
};

export const isLocale = (value: unknown): value is Locale => {
  return LOCALES.some((locale) => {
    return locale === value;
  });
};

// Page path in a language: "/qubit" → "/en/qubit"; unchanged for the primary language.
export const localePath = (locale: Locale, path: string): string => {
  if (locale === DEFAULT_LOCALE) {
    return path;
  }

  return path === "/" ? `/${locale}` : `/${locale}${path}`;
};
