// How many switches are shown at each stop of the doubling scene.
const LEVELS = [
  1,
  3,
  10,
  18,
  40,
  60,
  300,
];

export const STOPS = LEVELS.length;

// More than 2^18 points cannot be told apart on screen anyway
export const DRAWN = 18;

// Position in scene stops: 0 is the first text line, STOPS − 1 the last
export const stopAt = (progress: number): number => {
  return Math.min(1, Math.max(0, progress)) * (LEVELS.length - 1);
};

// The stop at which all points that fit on screen are drawn
export const DRAWN_STOP = LEVELS.indexOf(DRAWN);

// Number of switches at scroll progress `progress`: grows evenly between stops.
export const switchesAt = (progress: number): number => {
  const position = Math.min(1, Math.max(0, progress)) * (LEVELS.length - 1);
  const index = Math.min(LEVELS.length - 2, Math.floor(position));
  const from = LEVELS[index] ?? 1;
  const to = LEVELS[index + 1] ?? from;

  return from + (to - from) * (position - index);
};

// A number for display: the number itself, an optional power of ten and words around it.
export type BigNumber = {
  text: string;
  // exponent of ten if the number is written as «≈ 1,2 × 10ⁿ»
  exponent?: number;
  before?: string;
  after?: string;
};

const EXACT_UP_TO = 20;

// 2^switches for humans: exact while the number is readable, then mantissa and power of ten.
// tag is the Intl tag of the page locale.
export const variantsOf = (switches: number, tag: string): BigNumber => {
  if (switches <= EXACT_UP_TO) {
    return {
      text: (2 ** switches).toLocaleString(tag),
    };
  }

  const power = switches * Math.log10(2);
  const exponent = Math.floor(power);

  return {
    text: `≈ ${(10 ** (power - exponent)).toLocaleString(tag, {
      maximumFractionDigits: 1,
    })} × 10`,
    exponent,
  };
};

const SECONDS_SINCE_BIG_BANG_POWER = 60;
const ATOMS_IN_UNIVERSE_POWER = 266;

// What to compare the number of options with once it stops meaning anything
export const comparisonFor = (switches: number): "atoms" | "seconds" | null => {
  if (switches >= ATOMS_IN_UNIVERSE_POWER) {
    return "atoms";
  }

  return switches >= SECONDS_SINCE_BIG_BANG_POWER ? "seconds" : null;
};
