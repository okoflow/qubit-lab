import { blochState, collapse, mulberry32 } from "@/shared/quantum";

// The scene's arrow: 60° from the top, odds of zero are three to one
export const PREPARED_TILT = 60;
export const SHOTS = 1000;

const SEED = 4;

// A series of outcomes: each time a fresh identical arrow is prepared and measured by the real simulator.
export const measureSeries = (tilt: number, shots: number, seed: number): (0 | 1)[] => {
  const random = mulberry32(seed);
  const state = blochState((tilt * Math.PI) / 180, 0);

  return Array.from(
    {
      length: shots,
    },
    () => {
      return collapse(state, 0, random).outcome;
    }
  );
};

// The scene's outcomes are computed once; scrolling only reveals them in order
export const SCENE_SERIES = measureSeries(PREPARED_TILT, SHOTS, SEED);

// How many ones among the first `count` outcomes
export const onesAmong = (series: readonly (0 | 1)[], count: number): number => {
  return series.slice(0, count).reduce<number>((ones, outcome) => {
    return ones + outcome;
  }, 0);
};

// Scene storyboard in «stops» (0…5): first measurement, pause, series up to a thousand.
const FIRST_SHOT = 0.55;
const SERIES_START = 2.6;
const SERIES_END = 4;

const STOPS = 6;

// How many measurements are done at scroll progress `progress`. The series grows faster and faster: 1, 2, 4 … 1000.
export const shotsAt = (progress: number): number => {
  const position = progress * (STOPS - 1);

  if (position < FIRST_SHOT) {
    return 0;
  }

  if (position < SERIES_START) {
    return 1;
  }

  const ratio = Math.min(1, (position - SERIES_START) / (SERIES_END - SERIES_START));

  return Math.round(SHOTS ** ratio);
};

export type ScenePhase = "prepared" | "first" | "series" | "done";

export const phaseAt = (progress: number): ScenePhase => {
  const position = progress * (STOPS - 1);

  if (position < FIRST_SHOT) {
    return "prepared";
  }

  if (position < SERIES_START) {
    return "first";
  }

  return position < SERIES_END ? "series" : "done";
};

// How fresh the first measurement is: 1 at the moment of the answer, 0 a fifth of a stop later
export const firstShotFlash = (progress: number): number => {
  const since = progress * (STOPS - 1) - FIRST_SHOT;

  return since < 0 ? 0 : Math.max(0, 1 - since * 5);
};
