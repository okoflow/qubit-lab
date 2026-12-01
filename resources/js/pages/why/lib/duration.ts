import type { BigNumber } from "./doubling";

// The example machine checks a billion options per second
const CHECKS_PER_SECOND = 1e9;
const MINUTE = 60;
const HOUR = 3600;
const DAY = 86_400;
const YEAR = 31_557_600;
const UNIVERSE_AGE_YEARS = 13.8e9;

export const UNIVERSE_AGE_SECONDS = UNIVERSE_AGE_YEARS * YEAR;
export const DAY_SECONDS = DAY;
export const YEAR_SECONDS = YEAR;

// Time to brute-force a lock of `switches` switches, in seconds.
export const bruteForceSeconds = (switches: number): number => {
  return 2 ** switches / CHECKS_PER_SECOND;
};

// Words Intl lacks: «less than a second» and the template «{times} × the age of the Universe»
export type DurationWords = {
  instant: string;
  universe: string;
};

const unit = (value: number, name: string, tag: string): string => {
  return new Intl.NumberFormat(tag, {
    style: "unit",
    unit: name,
    unitDisplay: "long",
    maximumFractionDigits: 0,
  }).format(Math.round(value));
};

const NUMBER_PARTS = new Set([
  "integer",
  "group",
  "decimal",
  "fraction",
]);

// Years past a thousand are rounded to «1,2 тыс. лет»: the exact number says nothing there.
// The compact number and the word for «years» are built separately: the unit is taken from a whole thousand,
// otherwise Intl inflects it by the fractional part and yields «1,2 тыс. года».
const years = (value: number, tag: string): string => {
  if (value < 1000) {
    return unit(value, "year", tag);
  }

  const compact = new Intl.NumberFormat(tag, {
    notation: "compact",
    compactDisplay: "short",
    maximumFractionDigits: 1,
  }).format(value);
  const parts = new Intl.NumberFormat(tag, {
    style: "unit",
    unit: "year",
    unitDisplay: "long",
  }).formatToParts(1000);
  let placed = false;

  return parts
    .map((part) => {
      if (!NUMBER_PARTS.has(part.type)) {
        return part.value;
      }

      if (placed) {
        return "";
      }

      placed = true;

      return compact;
    })
    .join("");
};

const universes = (times: number, tag: string, template: string): BigNumber => {
  const [before = "", after = ""] = template.split("{times}");

  if (times < 1000) {
    return {
      before,
      text: Math.round(times).toLocaleString(tag),
      after,
    };
  }

  return {
    before,
    text: "10",
    exponent: Math.floor(Math.log10(times)),
    after,
  };
};

// Duration in words in the page locale: from «less than a second» to multiples of the age of the Universe.
export const describeDuration = (seconds: number, tag: string, words: DurationWords): BigNumber => {
  if (seconds < 1) {
    return {
      text: words.instant,
    };
  }

  if (seconds < MINUTE) {
    return {
      text: unit(seconds, "second", tag),
    };
  }

  if (seconds < HOUR) {
    return {
      text: unit(seconds / MINUTE, "minute", tag),
    };
  }

  if (seconds < DAY) {
    return {
      text: unit(seconds / HOUR, "hour", tag),
    };
  }

  if (seconds < YEAR) {
    return {
      text: unit(seconds / DAY, "day", tag),
    };
  }

  const span = seconds / YEAR;

  return span < UNIVERSE_AGE_YEARS
    ? {
        text: years(span, tag),
      }
    : universes(span / UNIVERSE_AGE_YEARS, tag, words.universe);
};

// The same as a single string, for substitution into task text
export const durationText = (seconds: number, tag: string, words: DurationWords): string => {
  const duration = describeDuration(seconds, tag, words);
  const power = duration.exponent === undefined ? "" : `^${duration.exponent}`;

  return `${duration.before ?? ""}${duration.text}${power}${duration.after ?? ""}`;
};
