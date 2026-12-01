import { expect, test } from "bun:test";
import { LOCALES } from "@/shared/i18n/locales";
import book from "../../../../data/book.json";
import { CHAPTERS, chapterAfter, chapterBySlug, PARTS } from "./chapters";
import { en } from "./titles/en";
import { he } from "./titles/he";
import { ko } from "./titles/ko";
import { ru } from "./titles/ru";

test("open chapters and languages match the list the server serves pages from", () => {
  const available = CHAPTERS.filter((chapter) => {
    return chapter.available;
  }).map((chapter) => {
    return chapter.slug;
  });

  expect(available).toEqual(book.chapters);
  expect<string[]>([
    ...LOCALES,
  ]).toEqual(book.locales);
});

test("chapters are numbered consecutively from zero, slugs are unique, parts cover all chapters", () => {
  expect(
    CHAPTERS.map((chapter) => {
      return chapter.number;
    })
  ).toEqual(
    CHAPTERS.map((_, index) => {
      return index;
    })
  );
  expect(
    new Set(
      CHAPTERS.map((chapter) => {
        return chapter.slug;
      })
    ).size
  ).toBe(CHAPTERS.length);
  expect(PARTS.flat()).toEqual(CHAPTERS);
});

test("chapter one follows the prologue, nothing follows the last chapter", () => {
  expect(chapterAfter(chapterBySlug("why"))?.slug).toBe("qubit");
  expect(chapterAfter(CHAPTERS.at(-1) as (typeof CHAPTERS)[number])).toBeUndefined();
});

test("every chapter and part has a title in every language", () => {
  for (const titles of [
    ru,
    en,
    ko,
    he,
  ]) {
    expect(titles.chapters).toHaveLength(CHAPTERS.length);
    expect(titles.parts).toHaveLength(PARTS.length);
    expect(titles.chapter).toContain("{number}");
  }
});
