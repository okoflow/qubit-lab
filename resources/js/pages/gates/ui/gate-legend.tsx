import { useGatesContent } from "../content";
import type { GateName } from "../lib/gates";

// Rotation axis on the icon: line endpoints in 100×100 icon coordinates
const AXES: Record<
  GateName,
  [
    number,
    number,
    number,
    number,
  ]
> = {
  X: [
    4,
    50,
    96,
    50,
  ],
  H: [
    17,
    83,
    83,
    17,
  ],
  Z: [
    50,
    4,
    50,
    96,
  ],
};
// Gate rule: what it does to |0⟩ and to |1⟩
const RULES: Record<GateName, string[]> = {
  X: [
    "X|0⟩ = |1⟩",
    "X|1⟩ = |0⟩",
  ],
  H: [
    "H|0⟩ = |+⟩",
    "H|1⟩ = |−⟩",
  ],
  Z: [
    "Z|0⟩ = |0⟩",
    "Z|1⟩ = −|1⟩",
  ],
};
// The content describes the gates in this order
const ORDER: GateName[] = [
  "X",
  "H",
  "Z",
];

// Letter reference: what each letter means, what the gate does and which axis it rotates around.
export const GateLegend = () => {
  const { legend } = useGatesContent();

  return (
    <ul className="legend">
      {ORDER.map((gate, index) => {
        const item = legend.items[index];
        const [fromX, fromY, toX, toY] = AXES[gate];

        return (
          <li className="legend-item" key={gate}>
            <div className="legend-head">
              <span className="legend-key">{gate}</span>
              <svg aria-hidden="true" className="legend-axis" viewBox="0 0 100 100">
                <circle className="dial-ring" cx={50} cy={50} r={36} />
                <line className="dial-ghost" x1={fromX} x2={toX} y1={fromY} y2={toY} />
              </svg>
            </div>
            <h3 className="legend-name">{item?.name}</h3>
            <div className="legend-rules" dir="ltr">
              {RULES[gate].map((rule) => {
                return <span key={rule}>{rule}</span>;
              })}
            </div>
            <p className="legend-does">{item?.does}</p>
            <p className="legend-why">{item?.why}</p>
          </li>
        );
      })}
    </ul>
  );
};
