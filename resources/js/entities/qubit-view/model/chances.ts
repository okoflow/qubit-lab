import { blochState, mixSeed, mulberry32, probabilities, sample } from "@/shared/quantum";

const toRadians = (degrees: number): number => {
  return (degrees * Math.PI) / 180;
};

// Chance of getting 0 for an arrow with tilt `tilt` and turn `turn` (degrees), whole percent.
export const zeroChance = (tilt: number, turn = 0): number => {
  return Math.round(probabilities(blochState(toRadians(tilt), toRadians(turn)))[0] * 100);
};

// How many zeros came up in `shots` measurements of an arrow with tilt `tilt`. The same seed and run give the same result.
export const countZeros = (tilt: number, shots: number, seed: number, run: number): number => {
  return sample(blochState(toRadians(tilt), 0), shots, mulberry32(mixSeed(seed, run)))["0"];
};
