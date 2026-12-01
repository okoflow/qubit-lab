import { fill, useContent } from "@/shared/i18n";
import type { Chapter } from "./chapters";
import { en } from "./titles/en";
import { he } from "./titles/he";
import { ko } from "./titles/ko";
import { ru, type Titles } from "./titles/ru";

const TITLES = {
  ru,
  en,
  ko,
  he,
};

type ChapterTitles = {
  titles: Titles;
  // «Prologue» for chapter zero, «Chapter 3» for the rest
  labelOf: (chapter: Chapter) => string;
  titleOf: (chapter: Chapter) => string;
  ideaOf: (chapter: Chapter) => string;
};

// Chapter and part titles in the page locale.
export const useTitles = (): ChapterTitles => {
  const titles = useContent<Titles>(TITLES);

  return {
    titles,
    labelOf: (chapter) => {
      return chapter.number === 0
        ? titles.prologue
        : fill(titles.chapter, {
            number: chapter.number,
          });
    },
    titleOf: (chapter) => {
      return titles.chapters[chapter.number]?.title ?? "";
    },
    ideaOf: (chapter) => {
      return titles.chapters[chapter.number]?.idea ?? "";
    },
  };
};
