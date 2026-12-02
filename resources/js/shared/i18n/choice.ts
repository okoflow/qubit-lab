import { isLocale, type Locale } from "./locales";

const STORAGE_KEY = "qubit-lab:locale:v1";

// The language the reader picked by hand. Once there is one, the book stops suggesting another.
export const readLocaleChoice = (): Locale | null => {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);

    return isLocale(stored) ? stored : null;
  } catch {
    return null;
  }
};

export const saveLocaleChoice = (locale: Locale): void => {
  try {
    window.localStorage.setItem(STORAGE_KEY, locale);
  } catch {
    // storage is unavailable (private mode): the suggestion may show again on the next page
  }
};
