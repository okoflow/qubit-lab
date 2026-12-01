// The same query as the stacked scrolly layout in book.css: a narrow or tall window puts the text in a card
// under the scene. Scenes read it to place their figure beside the text or above the card.
const STACKED = "(max-width: 800px), (max-aspect-ratio: 23/20)";

let query: MediaQueryList | null = null;

// true when the scene's text stands beside it; the figure then sits on the opposite side
export const isSideBySide = (): boolean => {
  query ??= window.matchMedia(STACKED);

  return !query.matches;
};
