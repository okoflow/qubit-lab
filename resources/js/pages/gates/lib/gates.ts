import { blochVector, type Op, rotateVec, runOps, type Vec3, zeroState } from "@/shared/quantum";

export type GateName = "X" | "H" | "Z";

// Arrow state after applying gates in order, starting from zero. Computed by the real simulator.
const stateAfter = (gates: readonly GateName[]) => {
  return runOps(
    zeroState(1),
    gates.map((gate): Op => {
      return {
        gate,
        target: 0,
      };
    })
  );
};

export type Arrow = {
  // tilt from the top and turn around the vertical, degrees
  tilt: number;
  turn: number;
  // chance of getting 0, whole percent
  zero: number;
  // arrow vector: x and y lie in the equatorial plane, z points to the «0» pole
  vector: Vec3;
};

// Rounding without negative zero
const whole = (value: number): number => {
  return Math.round(value) + 0;
};

export const arrowAfter = (gates: readonly GateName[]): Arrow => {
  const vector = blochVector(stateAfter(gates), 0);
  const [x, y, z] = vector;
  // The turn is undefined at the poles: treat it as zero there so rounding errors do not make the figure jitter
  const turn = Math.hypot(x, y) < 1e-6 ? 0 : (Math.atan2(y, x) * 180) / Math.PI;

  return {
    tilt: whole((Math.acos(Math.min(1, Math.max(-1, z))) * 180) / Math.PI),
    turn: whole(turn < 0 ? turn + 360 : turn) % 360,
    zero: whole(((1 + z) / 2) * 100),
    vector,
  };
};

// How close the arrow is to the goal direction: 1 means equal, −1 means opposite
export const alignment = (arrow: Arrow, goal: Vec3): number => {
  return arrow.vector[0] * goal[0] + arrow.vector[1] * goal[1] + arrow.vector[2] * goal[2];
};

// Rotation axes in scene coordinates: y up (the «0» pole), x to the right.
const AXES: Record<GateName, Vec3> = {
  X: [
    1,
    0,
    0,
  ],
  Z: [
    0,
    1,
    0,
  ],
  H: [
    Math.SQRT1_2,
    Math.SQRT1_2,
    0,
  ],
};

export const axisOf = (gate: GateName): Vec3 => {
  return AXES[gate];
};

// Scene storyboard: what gets pressed between adjacent stops
const SEGMENTS: GateName[][] = [
  [
    "X",
  ],
  [
    "X",
  ],
  [
    "H",
  ],
  [
    "H",
  ],
  [
    "H",
    "Z",
  ],
  [
    "H",
  ],
];

export const SCENE_GATES: GateName[] = SEGMENTS.flat();
export const STOPS = SEGMENTS.length + 1;

// The rotation happens mid-segment so the arrow rests at the stops
const TURN_FROM = 0.2;
const TURN_SPAN = 0.7;

const ease = (ratio: number): number => {
  return ratio * ratio * (3 - 2 * ratio);
};

export type SceneMoment = {
  // how many gates have been fully applied
  applied: number;
  // the gate in progress and the completed fraction of its half-turn
  turning: GateName | null;
  ratio: number;
};

export const momentAt = (progress: number): SceneMoment => {
  const position = Math.min(1, Math.max(0, progress)) * SEGMENTS.length;
  const index = Math.min(SEGMENTS.length - 1, Math.floor(position));
  const gates = SEGMENTS[index] ?? [];
  const before = SEGMENTS.slice(0, index).flat().length;
  const within = Math.min(1, Math.max(0, (position - index - TURN_FROM) / TURN_SPAN)) * gates.length;
  const done = Math.min(gates.length, Math.floor(within));

  return {
    applied: before + done,
    turning: within > 0 && done < gates.length ? (gates[done] ?? null) : null,
    ratio: ease(within - done),
  };
};

// Arrow tip in scene coordinates at a given point of the storyboard
export const tipAt = (moment: SceneMoment): Vec3 => {
  let tip: Vec3 = [
    0,
    1,
    0,
  ];

  for (const gate of SCENE_GATES.slice(0, moment.applied)) {
    tip = rotateVec(tip, axisOf(gate), Math.PI);
  }

  return moment.turning ? rotateVec(tip, axisOf(moment.turning), Math.PI * moment.ratio) : tip;
};
