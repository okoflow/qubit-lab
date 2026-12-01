// Deterministic generator: the same seed always gives the same sequence.
export type Rng = () => number;

export function mulberry32(seed: number): Rng {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d_2b_79_f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4_294_967_296;
  };
}

// Mixes two numbers into one seed (e.g. a lesson seed and a measurement run number).
export function mixSeed(a: number, b: number): number {
  return (Math.imul(a | 0, 0x9e_37_79_b1) ^ Math.imul((b | 0) + 0x7f_4a_7c_15, 0x85_eb_ca_6b)) >>> 0;
}
