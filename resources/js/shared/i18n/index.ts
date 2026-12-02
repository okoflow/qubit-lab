import { usePage } from "@inertiajs/react";
import { DEFAULT_LOCALE, isLocale, LOCALE_TAGS, type Locale } from "./locales";
import { en } from "./ui/en";
import { he } from "./ui/he";
import { ko } from "./ui/ko";
import { ru, type UiText } from "./ui/ru";

export { readLocaleChoice, saveLocaleChoice } from "./choice";
export type { Locale } from "./locales";
export { isRightToLeft, LOCALE_NAMES, LOCALES, localePath, preferredLocale } from "./locales";

const UI: Record<Locale, UiText> = {
  ru,
  en,
  ko,
  he,
};

// The page locale comes from the server as a shared prop; it is also set in <html lang>.
export const useLocale = (): Locale => {
  const { locale } = usePage().props;

  return isLocale(locale) ? locale : DEFAULT_LOCALE;
};

type Variables = Record<string, string | number>;

// fill("Shots: {shots}", { shots: 50 }) substitutes values into the curly braces
export const fill = (text: string, variables: Variables): string => {
  return text.replace(/\{(\w+)\}/g, (match, name: string) => {
    return name in variables ? String(variables[name]) : match;
  });
};

// UI strings in the page locale
export const useT = (): ((key: keyof UiText) => string) => {
  const dictionary = UI[useLocale()];

  return (key) => {
    return dictionary[key];
  };
};

// UI strings of another language: a suggestion to switch is written in the language it offers
export const uiTextOf = (locale: Locale): UiText => {
  return UI[locale];
};

// Chapter content in the page locale: a chapter holds one object of the same shape per language
export const useContent = <Content>(byLocale: Record<Locale, Content>): Content => {
  return byLocale[useLocale()];
};

// Intl tag for the page locale
export const useLocaleTag = (): string => {
  return LOCALE_TAGS[useLocale()];
};

// A number in the page locale: «0,6» in Russian text, «0.6» in English
export const useNumber = (): ((value: number, digits?: number) => string) => {
  const tag = useLocaleTag();

  return (value, digits = 2) => {
    return new Intl.NumberFormat(tag, {
      maximumFractionDigits: digits,
    }).format(value);
  };
};
