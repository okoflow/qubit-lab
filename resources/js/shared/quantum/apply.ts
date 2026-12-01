import type { Mat2 } from "./complex";
import { GATES, type GateId } from "./gates";
import { cloneState, type State } from "./state";

export type Op = {
  gate: GateId;
  target: number;
  controls?: number[];
  parameters?: number[];
};

const bit = (n: number, q: number) => {
  return 1 << (n - 1 - q);
};

// Applies a 2×2 matrix to the target qubit (if all controls = 1). The full 2^n matrix is never built.
export function applyMatrix(s: State, mat: Mat2, target: number, controls: number[] = []): State {
  const { n } = s;
  if (target < 0 || target >= n) {
    throw new Error(`bad target ${target}`);
  }
  for (const c of controls) {
    if (c < 0 || c >= n || c === target) {
      throw new Error(`bad control ${c}`);
    }
  }
  const out = cloneState(s);
  const tm = bit(n, target);
  let cm = 0;
  for (const c of controls) {
    cm |= bit(n, c);
  }
  const [[ar, ai], [br, bi], [cr, ci], [dr, di]] = mat;
  for (let i = 0; i < 1 << n; i++) {
    if (i & tm || (i & cm) !== cm) {
      continue;
    }
    const j = i | tm;
    const x0r = s.re[i],
      x0i = s.im[i],
      x1r = s.re[j],
      x1i = s.im[j];
    out.re[i] = ar * x0r - ai * x0i + br * x1r - bi * x1i;
    out.im[i] = ar * x0i + ai * x0r + br * x1i + bi * x1r;
    out.re[j] = cr * x0r - ci * x0i + dr * x1r - di * x1i;
    out.im[j] = cr * x0i + ci * x0r + dr * x1i + di * x1r;
  }
  return out;
}

export function applyOp(s: State, op: Op): State {
  const def = GATES[op.gate];
  const controls = op.controls ?? [];
  if (def.needsControl && controls.length === 0) {
    throw new Error(`${op.gate} needs a control`);
  }
  return applyMatrix(s, def.matrix(op.parameters), op.target, controls);
}

export function runOps(s: State, ops: readonly Op[]): State {
  return ops.reduce(applyOp, s);
}
