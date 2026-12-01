// The book's table of contents: structure without text. Slugs of open chapters match resources/data/book.json,
// which a test checks. Titles for each language live in titles/.
export type Chapter = {
  number: number;
  slug: string;
  available: boolean;
};

// Open chapters in order; the rest get a placeholder slug and a «coming soon» mark
const WRITTEN = [
  "why",
  "qubit",
  "measure",
  "gates",
];

// Chapters per part: prologue, one qubit, interference, many qubits, algorithms, reality
const PART_SIZES = [
  1,
  4,
  2,
  3,
  3,
  3,
];

const TOTAL = PART_SIZES.reduce((sum, size) => {
  return sum + size;
}, 0);

export const CHAPTERS: Chapter[] = Array.from(
  {
    length: TOTAL,
  },
  (_, number) => {
    const slug = WRITTEN[number];

    return {
      number,
      slug: slug ?? `chapter-${number}`,
      available: slug !== undefined,
    };
  }
);

// Chapters grouped by part in table-of-contents order
export const PARTS: Chapter[][] = PART_SIZES.map((size, part) => {
  const start = PART_SIZES.slice(0, part).reduce((sum, previous) => {
    return sum + previous;
  }, 0);

  return CHAPTERS.slice(start, start + size);
});

export const chapterBySlug = (slug: string): Chapter => {
  const chapter = CHAPTERS.find((candidate) => {
    return candidate.slug === slug;
  });

  if (!chapter) {
    throw new Error(`Глава не найдена: ${slug}`);
  }

  return chapter;
};

export const chapterAfter = (chapter: Chapter): Chapter | undefined => {
  return CHAPTERS[chapter.number + 1];
};
