import { describe, expect, test } from "bun:test";
import {
  applyMatrix,
  applyOp,
  basisState,
  blochState,
  blochVector,
  collapse,
  equalUpToPhase,
  fidelity,
  GATES,
  type GateId,
  gateAtProgress,
  mulberry32,
  norm2,
  normalizeGlobalPhase,
  probabilityMap,
  rotateVec,
  runOps,
  sample,
  zeroState,
} from "./index";

const near = (a: number, b: number, eps = 1e-9) => {
  return expect(Math.abs(a - b)).toBeLessThan(eps);
};
const vecNear = (v: readonly number[], w: readonly number[], eps = 1e-9) => {
  for (const [index, value] of v.entries()) {
    near(value, w[index] ?? Number.NaN, eps);
  }
};
const plus = () => {
  return applyOp(zeroState(1), {
    gate: "H",
    target: 0,
  });
};

describe("normalization", () => {
  test("norm is 1 after every gate", () => {
    const ids: GateId[] = [
      "X",
      "Y",
      "Z",
      "H",
      "S",
      "T",
    ];
    let s = blochState(0.7, 1.9);
    for (const g of ids) {
      s = applyOp(s, {
        gate: g,
        target: 0,
      });
      near(norm2(s), 1);
    }
    s = applyOp(s, {
      gate: "Ry",
      target: 0,
      parameters: [
        1.234,
      ],
    });
    near(norm2(s), 1);
  });
});

describe("identities", () => {
  test("H·H = I", () => {
    const s = blochState(0.9, 0.4);
    expect(
      equalUpToPhase(
        runOps(s, [
          {
            gate: "H",
            target: 0,
          },
          {
            gate: "H",
            target: 0,
          },
        ]),
        s
      )
    ).toBe(true);
  });
  test("X·X = I", () => {
    const s = blochState(0.9, 0.4);
    expect(
      equalUpToPhase(
        runOps(s, [
          {
            gate: "X",
            target: 0,
          },
          {
            gate: "X",
            target: 0,
          },
        ]),
        s
      )
    ).toBe(true);
  });
  test("HZH = X", () => {
    for (const s of [
      zeroState(1),
      blochState(1.1, 2.2),
      plus(),
    ]) {
      const a = runOps(s, [
        {
          gate: "H",
          target: 0,
        },
        {
          gate: "Z",
          target: 0,
        },
        {
          gate: "H",
          target: 0,
        },
      ]);
      expect(
        equalUpToPhase(
          a,
          applyOp(s, {
            gate: "X",
            target: 0,
          })
        )
      ).toBe(true);
    }
  });
  test("Bell state from H + CNOT", () => {
    const s = runOps(zeroState(2), [
      {
        gate: "H",
        target: 0,
      },
      {
        gate: "CNOT",
        target: 1,
        controls: [
          0,
        ],
      },
    ]);
    const p = probabilityMap(s);
    near(p["00"], 0.5);
    near(p["11"], 0.5);
    near(p["01"], 0);
    near(p["10"], 0);
  });
  test("CNOT without a control throws", () => {
    expect(() => {
      return applyOp(zeroState(2), {
        gate: "CNOT",
        target: 1,
      });
    }).toThrow();
  });
  test("8 qubits work, 9 do not", () => {
    near(
      norm2(
        applyOp(zeroState(8), {
          gate: "H",
          target: 3,
        })
      ),
      1
    );
    expect(() => {
      return zeroState(9);
    }).toThrow();
  });
});

describe("Bloch vector", () => {
  test("|0>, |1>, |+>, |->, |i>", () => {
    vecNear(
      blochVector(zeroState(1), 0),
      [
        0,
        0,
        1,
      ]
    );
    vecNear(
      blochVector(basisState("1"), 0),
      [
        0,
        0,
        -1,
      ]
    );
    vecNear(
      blochVector(plus(), 0),
      [
        1,
        0,
        0,
      ]
    );
    vecNear(
      blochVector(
        applyOp(basisState("1"), {
          gate: "H",
          target: 0,
        }),
        0
      ),
      [
        -1,
        0,
        0,
      ]
    );
    vecNear(
      blochVector(
        applyOp(plus(), {
          gate: "S",
          target: 0,
        }),
        0
      ),
      [
        0,
        1,
        0,
      ]
    );
  });
  test("length < 1 for an entangled qubit", () => {
    const bell = runOps(zeroState(2), [
      {
        gate: "H",
        target: 0,
      },
      {
        gate: "CNOT",
        target: 1,
        controls: [
          0,
        ],
      },
    ]);
    for (const q of [
      0,
      1,
    ]) {
      near(Math.hypot(...blochVector(bell, q)), 0);
    }
  });
  test("a qubit in a product state stays on the sphere", () => {
    const s = applyOp(zeroState(2), {
      gate: "H",
      target: 1,
    });
    near(Math.hypot(...blochVector(s, 0)), 1);
    vecNear(
      blochVector(s, 1),
      [
        1,
        0,
        0,
      ]
    );
  });
});

describe("measurement", () => {
  test("sample(1000) with a seed is deterministic and close to the probabilities", () => {
    const s = plus();
    const a = sample(s, 1000, mulberry32(42));
    const b = sample(s, 1000, mulberry32(42));
    expect(a).toEqual(b);
    expect(a["0"] + a["1"]).toBe(1000);
    expect(Math.abs(a["0"] - 500)).toBeLessThan(60);
    expect(sample(s, 1000, mulberry32(43))).not.toEqual(a);
  });
  test("|0> always gives 0", () => {
    expect(sample(zeroState(1), 1000, mulberry32(1))["0"]).toBe(1000);
  });
  test("collapsing one qubit of a Bell pair fixes the other", () => {
    const bell = runOps(zeroState(2), [
      {
        gate: "H",
        target: 0,
      },
      {
        gate: "CNOT",
        target: 1,
        controls: [
          0,
        ],
      },
    ]);
    for (let seed = 1; seed < 8; seed++) {
      const { state, outcome } = collapse(bell, 0, mulberry32(seed));
      near(norm2(state), 1);
      near(probabilityMap(state)[outcome ? "11" : "00"], 1);
    }
  });
});

describe("comparison and phase", () => {
  test("global phase is ignored", () => {
    const s = blochState(1, 1);
    const phased = {
      n: 1,
      re: s.im.map((x) => {
        return -x;
      }),
      im: s.re.slice(),
    }; // multiplied by i
    expect(equalUpToPhase(s, phased)).toBe(true);
    near(fidelity(zeroState(1), basisState("1")), 0);
  });
  test("phase normalization: Z on |1> does not recolor the bar", () => {
    const one = basisState("1");
    const z = applyOp(one, {
      gate: "Z",
      target: 0,
    });
    const a = normalizeGlobalPhase(one);
    const b = normalizeGlobalPhase(z);
    near(b.re[1], 1);
    near(b.im[1], 0);
    near(a.re[1], 1);
  });
  test("normalization keeps the relative phase of |->", () => {
    const m = normalizeGlobalPhase(
      applyOp(basisState("1"), {
        gate: "H",
        target: 0,
      })
    );
    near(m.re[0], Math.SQRT1_2);
    near(m.re[1], -Math.SQRT1_2);
  });
});

describe("rotation animation", () => {
  test("X on |i>: the arrow stays on the sphere surface the whole way", () => {
    const start = applyOp(plus(), {
      gate: "S",
      target: 0,
    }); // |i>
    const v0 = blochVector(start, 0);
    const { axis, angle } = GATES.X.rotation();
    for (let k = 0; k <= 20; k++) {
      const t = k / 20;
      near(Math.hypot(...rotateVec(v0, axis, angle * t)), 1);
      // the same, but via the matrix for a fraction of the path
      const mid = applyMatrix(start, gateAtProgress("X", t), 0);
      near(Math.hypot(...blochVector(mid, 0)), 1);
      vecNear(blochVector(mid, 0), rotateVec(v0, axis, angle * t), 1e-9);
    }
    // path end = gate result; halfway the arrow is on the z axis, not at the center (|v|=1)
    vecNear(
      blochVector(
        applyOp(start, {
          gate: "X",
          target: 0,
        }),
        0
      ),
      [
        0,
        -1,
        0,
      ]
    );
    vecNear(
      rotateVec(v0, axis, angle * 0.5),
      [
        0,
        0,
        1,
      ]
    );
  });
  test("all gates: the rotation path yields the same arrow as the matrix", () => {
    const ids: GateId[] = [
      "X",
      "Y",
      "Z",
      "H",
      "S",
      "T",
    ];
    const s = blochState(0.8, 0.3);
    const v0 = blochVector(s, 0);
    for (const g of ids) {
      const { axis, angle } = GATES[g].rotation();
      vecNear(
        rotateVec(v0, axis, angle),
        blochVector(
          applyOp(s, {
            gate: g,
            target: 0,
          }),
          0
        )
      );
    }
  });
});
