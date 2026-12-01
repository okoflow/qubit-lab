import { cloneState, type State } from "./state";

// |<a|b>|², independent of global phase.
export function fidelity(a: State, b: State): number {
  if (a.n !== b.n) {
    return 0;
  }
  let re = 0,
    im = 0;
  for (let i = 0; i < a.re.length; i++) {
    re += a.re[i] * b.re[i] + a.im[i] * b.im[i];
    im += a.re[i] * b.im[i] - a.im[i] * b.re[i];
  }
  return re * re + im * im;
}

export function equalUpToPhase(a: State, b: State, eps = 1e-9): boolean {
  return fidelity(a, b) >= 1 - eps;
}

// For display: the first non-negligible amplitude is made real and positive.
export function normalizeGlobalPhase(s: State): State {
  const out = cloneState(s);
  let k = -1;
  for (let i = 0; i < s.re.length; i++) {
    if (s.re[i] * s.re[i] + s.im[i] * s.im[i] > 1e-12) {
      k = i;
      break;
    }
  }
  if (k < 0) {
    return out;
  }
  const r = Math.hypot(s.re[k], s.im[k]);
  const cr = s.re[k] / r,
    ci = -s.im[k] / r; // multiply by conj(phase)
  for (let i = 0; i < s.re.length; i++) {
    const a = s.re[i],
      b = s.im[i];
    out.re[i] = a * cr - b * ci;
    out.im[i] = a * ci + b * cr;
  }
  return out;
}
