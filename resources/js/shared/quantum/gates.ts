import type { C, Mat2 } from "./complex";

export type Vec3 = readonly [
  number,
  number,
  number,
];
export type GateId = "X" | "Y" | "Z" | "H" | "S" | "T" | "Rx" | "Ry" | "Rz" | "CNOT";

// Rotation of the arrow on the sphere: around an axis by an angle (right-hand rule).
type Rotation = {
  axis: Vec3;
  angle: number;
};

export type GateDef = {
  id: GateId;
  matrix: (parameters?: number[]) => Mat2;
  rotation: (parameters?: number[]) => Rotation;
  parameterCount: number;
  needsControl: boolean; // CNOT = X with a required control
};

const I: C = [
  0,
  1,
];
const R2 = Math.SQRT1_2;
const AX: Vec3 = [
  1,
  0,
  0,
];
const AY: Vec3 = [
  0,
  1,
  0,
];
const AZ: Vec3 = [
  0,
  0,
  1,
];
const AH: Vec3 = [
  R2,
  0,
  R2,
];

const m = (a: C, b: C, c: C, d: C): Mat2 => {
  return [
    a,
    b,
    c,
    d,
  ];
};
const one: C = [
  1,
  0,
];
const zero: C = [
  0,
  0,
];
const expi = (t: number): C => {
  return [
    Math.cos(t),
    Math.sin(t),
  ];
};

// Rotation matrix around an axis by an angle: cos(θ/2)·1 − i·sin(θ/2)·(n·σ). Also used for animation.
function rotationMatrix(axis: Vec3, angle: number): Mat2 {
  const c = Math.cos(angle / 2);
  const s = Math.sin(angle / 2);
  const [nx, ny, nz] = axis;
  // −i·s·(nx X + ny Y + nz Z) = [[−i s nz, −i s (nx − i ny)], [−i s (nx + i ny), i s nz]]
  return m(
    [
      c,
      -s * nz,
    ],
    [
      -s * ny,
      -s * nx,
    ],
    [
      s * ny,
      -s * nx,
    ],
    [
      c,
      s * nz,
    ]
  );
}

const fixed = (matrix: Mat2, axis: Vec3, angle: number, needsControl = false) => {
  return {
    matrix: () => {
      return matrix;
    },
    rotation: () => {
      return {
        axis,
        angle,
      };
    },
    parameterCount: 0,
    needsControl,
  } as const;
};

const X_M = m(zero, one, one, zero);
const Y_M = m(
  zero,
  [
    0,
    -1,
  ],
  I,
  zero
);
const Z_M = m(
  one,
  zero,
  zero,
  [
    -1,
    0,
  ]
);

export const GATES: Record<GateId, GateDef> = {
  X: {
    id: "X",
    ...fixed(X_M, AX, Math.PI),
  },
  Y: {
    id: "Y",
    ...fixed(Y_M, AY, Math.PI),
  },
  Z: {
    id: "Z",
    ...fixed(Z_M, AZ, Math.PI),
  },
  H: {
    id: "H",
    ...fixed(
      m(
        [
          R2,
          0,
        ],
        [
          R2,
          0,
        ],
        [
          R2,
          0,
        ],
        [
          -R2,
          0,
        ]
      ),
      AH,
      Math.PI
    ),
  },
  S: {
    id: "S",
    ...fixed(m(one, zero, zero, I), AZ, Math.PI / 2),
  },
  T: {
    id: "T",
    ...fixed(m(one, zero, zero, expi(Math.PI / 4)), AZ, Math.PI / 4),
  },
  CNOT: {
    id: "CNOT",
    ...fixed(X_M, AX, Math.PI, true),
  },
  Rx: rot("Rx", AX),
  Ry: rot("Ry", AY),
  Rz: rot("Rz", AZ),
};

function rot(id: GateId, axis: Vec3): GateDef {
  return {
    id,
    matrix: (
      p = [
        0,
      ]
    ) => {
      return rotationMatrix(axis, p[0] ?? 0);
    },
    rotation: (
      p = [
        0,
      ]
    ) => {
      return {
        axis,
        angle: p[0] ?? 0,
      };
    },
    parameterCount: 1,
    needsControl: false,
  };
}

// Rotates a Bloch vector (Rodrigues' formula) to animate the arrow.
export function rotateVec(v: Vec3, axis: Vec3, angle: number): Vec3 {
  const [kx, ky, kz] = axis;
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  const dot = kx * v[0] + ky * v[1] + kz * v[2];
  const cx = ky * v[2] - kz * v[1];
  const cy = kz * v[0] - kx * v[2];
  const cz = kx * v[1] - ky * v[0];
  return [
    v[0] * c + cx * s + kx * dot * (1 - c),
    v[1] * c + cy * s + ky * dot * (1 - c),
    v[2] * c + cz * s + kz * dot * (1 - c),
  ];
}

// Gate matrix at fraction t ∈ [0,1] of its path: rotation by angle·t around its axis.
export function gateAtProgress(id: GateId, t: number, parameters?: number[]): Mat2 {
  const { axis, angle } = GATES[id].rotation(parameters);
  return rotationMatrix(axis, angle * t);
}
