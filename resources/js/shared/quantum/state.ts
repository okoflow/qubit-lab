// State vector of n qubits (n ≤ 8). Qubit 0 is the most significant bit of the index, as in the string '01'.
const MAX_QUBITS = 8;

export type State = {
  readonly n: number;
  readonly re: Float64Array;
  readonly im: Float64Array;
};

export function zeroState(n: number): State {
  if (!Number.isInteger(n) || n < 1 || n > MAX_QUBITS) {
    throw new Error(`qubits must be 1..${MAX_QUBITS}`);
  }
  const re = new Float64Array(1 << n);
  re[0] = 1;
  return {
    n,
    re,
    im: new Float64Array(1 << n),
  };
}

const BITS = /^[01]+$/;

export function basisState(bits: string): State {
  const n = bits.length;
  const s = zeroState(n);
  if (!BITS.test(bits)) {
    throw new Error(`bad bits: ${bits}`);
  }
  s.re[0] = 0;
  s.re[Number.parseInt(bits, 2)] = 1;
  return s;
}

// A single arrow: cos(θ/2)|0> + e^{iφ} sin(θ/2)|1>. θ is measured from north, φ from the x axis toward y.
export function blochState(theta: number, phi: number): State {
  const s = zeroState(1);
  s.re[0] = Math.cos(theta / 2);
  s.re[1] = Math.sin(theta / 2) * Math.cos(phi);
  s.im[1] = Math.sin(theta / 2) * Math.sin(phi);
  return s;
}

export function cloneState(s: State): State {
  return {
    n: s.n,
    re: s.re.slice(),
    im: s.im.slice(),
  };
}

export function norm2(s: State): number {
  let sum = 0;
  for (let i = 0; i < s.re.length; i++) {
    sum += s.re[i] * s.re[i] + s.im[i] * s.im[i];
  }
  return sum;
}

export function bitsOf(index: number, n: number): string {
  return index.toString(2).padStart(n, "0");
}
