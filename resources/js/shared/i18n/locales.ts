// Book languages. The first is the default one: its URLs have no prefix. The list matches resources/data/book.json.
// Russian is the original text, but English is the default: most readers arrive from English-language links.
export const LOCALES = [
  "en",
  "ru",
  "ko",
  "he",
] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

// Each language's name for itself, used as its label in the switcher
export const LOCALE_NAMES: Record<Locale, string> = {
  en: "English",
  ru: "Русский",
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

// Page path in a language: "/qubit" → "/ru/qubit"; unchanged for the default language.
export const localePath = (locale: Locale, path: string): string => {
  if (locale === DEFAULT_LOCALE) {
    return path;
  }

  return path === "/" ? `/${locale}` : `/${locale}${path}`;
};

// Right-to-left scripts; the server keeps the same list in Book::isRightToLeft()
export const isRightToLeft = (locale: Locale): boolean => {
  return locale === "he";
};

// Old codes some browsers still send for languages the book has
const ALIASES: Record<string, Locale> = {
  iw: "he",
};

// The book language closest to the reader's browser languages, in their order of preference: "ru-RU" → "ru".
// null when the book has none of them.
export const preferredLocale = (languages: readonly string[]): Locale | null => {
  for (const language of languages) {
    const primary = language.toLowerCase().split("-")[0] ?? "";
    const locale = ALIASES[primary] ?? primary;

    if (isLocale(locale)) {
      return locale;
    }
  }

  return null;
};
