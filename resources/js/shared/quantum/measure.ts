import type { Rng } from "./rng";
import { bitsOf, cloneState, type State } from "./state";

export function probabilities(s: State): Float64Array {
  const p = new Float64Array(s.re.length);
  for (let i = 0; i < p.length; i++) {
    p[i] = s.re[i] * s.re[i] + s.im[i] * s.im[i];
  }
  return p;
}

// Probabilities by bit string: { '0': 0.75, '1': 0.25 }
export function probabilityMap(s: State): Record<string, number> {
  const p = probabilities(s);
  const out: Record<string, number> = {};
  for (let i = 0; i < p.length; i++) {
    out[bitsOf(i, s.n)] = p[i];
  }
  return out;
}

// `shots` independent runs on copies of the state → counts by bit string.
export function sample(s: State, shots: number, rng: Rng): Record<string, number> {
  const p = probabilities(s);
  const cum = new Float64Array(p.length);
  let acc = 0;
  for (let i = 0; i < p.length; i++) {
    acc += p[i] ?? 0;
    cum[i] = acc;
  }
  const counts: Record<string, number> = {};
  for (let i = 0; i < p.length; i++) {
    counts[bitsOf(i, s.n)] = 0;
  }
  for (let k = 0; k < shots; k++) {
    const r = rng() * acc;
    let i = 0;
    while (i < p.length - 1 && r >= cum[i]) {
      i++;
    }
    counts[bitsOf(i, s.n)]++;
  }
  return counts;
}

// Measures one qubit with collapse: the state collapses and is renormalized.
export function collapse(
  s: State,
  qubit: number,
  rng: Rng
): {
  state: State;
  outcome: 0 | 1;
} {
  const m = 1 << (s.n - 1 - qubit);
  let p1 = 0;
  for (let i = 0; i < s.re.length; i++) {
    if (i & m) {
      p1 += s.re[i] * s.re[i] + s.im[i] * s.im[i];
    }
  }
  const outcome: 0 | 1 = rng() < p1 ? 1 : 0;
  const keep = outcome === 1 ? p1 : 1 - p1;
  const k = 1 / Math.sqrt(keep);
  const out = cloneState(s);
  for (let i = 0; i < out.re.length; i++) {
    if (!!(i & m) === (outcome === 1)) {
      out.re[i] *= k;
      out.im[i] *= k;
    } else {
      out.re[i] = 0;
      out.im[i] = 0;
    }
  }
  return {
    state: out,
    outcome,
  };
}
