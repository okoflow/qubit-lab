import { expect, test } from "bun:test";
import { DEFAULT_LOCALE, LOCALES, localePath, preferredLocale } from "./locales";

test("English is the default language and has no address prefix", () => {
  expect(DEFAULT_LOCALE).toBe("en");
  expect<string>(LOCALES[0]).toBe(DEFAULT_LOCALE);
  expect(localePath("en", "/qubit")).toBe("/qubit");
  expect(localePath("ru", "/qubit")).toBe("/ru/qubit");
  expect(localePath("ru", "/")).toBe("/ru");
});

test("the browser's first language the book has wins", () => {
  expect(
    preferredLocale([
      "ru-RU",
      "en-US",
    ])
  ).toBe("ru");
  expect(
    preferredLocale([
      "fr-FR",
      "ko",
      "en",
    ])
  ).toBe("ko");
  expect(
    preferredLocale([
      "EN-gb",
    ])
  ).toBe("en");
});

test("old Hebrew code and unknown languages", () => {
  expect(
    preferredLocale([
      "iw-IL",
    ])
  ).toBe("he");
  expect(
    preferredLocale([
      "fr",
      "de",
    ])
  ).toBeNull();
  expect(preferredLocale([])).toBeNull();
});
