import type { Vec3 } from "./gates";
import type { State } from "./state";

// Bloch vector of qubit q via the reduced density matrix. Length < 1 means the qubit is entangled.
export function blochVector(s: State, q: number): Vec3 {
  const m = 1 << (s.n - 1 - q);
  let r00 = 0,
    r11 = 0,
    r01re = 0,
    r01im = 0;
  for (let i = 0; i < s.re.length; i++) {
    if (i & m) {
      continue;
    }
    const j = i | m;
    const ar = s.re[i],
      ai = s.im[i],
      br = s.re[j],
      bi = s.im[j];
    r00 += ar * ar + ai * ai;
    r11 += br * br + bi * bi;
    // ρ01 = Σ a·conj(b)
    r01re += ar * br + ai * bi;
    r01im += ai * br - ar * bi;
  }
  return [
    2 * r01re,
    -2 * r01im,
    r00 - r11,
  ];
}
