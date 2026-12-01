// Storyboard of the «switch unfolds into a sphere» scene by scroll progress.
const UNFOLD_START = 0.08;
const UNFOLD_END = 0.32;
const TOUR_START = 0.3;
const TOUR_END = 0.84;
const BIT_END = 0.06;

export const CONTROL_START = 0.86;

const smooth = (from: number, to: number, value: number): number => {
  const ratio = Math.min(1, Math.max(0, (value - from) / (to - from)));

  return ratio * ratio * (3 - 2 * ratio);
};

// 0: two points on a rail, 1: the full sphere
export const unfoldAt = (progress: number): number => {
  return smooth(UNFOLD_START, UNFOLD_END, progress);
};

export type Direction = [
  number,
  number,
  number,
];

// Where the arrow points while scrolling drives it. The y axis is up: the «0» pole is on top.
export const guidedDirection = (progress: number, time: number): Direction => {
  if (progress < BIT_END) {
    return [
      0,
      Math.sin(time * 1.7) > 0 ? 1 : -1,
      0,
    ];
  }

  const tour = smooth(TOUR_START, TOUR_END, progress);
  const theta = Math.sqrt(tour) * 1.95;
  const phi = tour * Math.PI * 2.4 + 0.6;

  return [
    Math.sin(theta) * Math.cos(phi),
    Math.cos(theta),
    Math.sin(theta) * Math.sin(phi),
  ];
};

export const isBitPhase = (progress: number): boolean => {
  return progress < UNFOLD_START;
};
