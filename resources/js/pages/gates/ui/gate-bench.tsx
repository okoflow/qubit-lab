import { ChanceBars, TiltDial, TurnDial } from "@/entities/qubit-view";
import { fill } from "@/shared/i18n";
import { useGatesContent } from "../content";
import { arrowAfter, type GateName } from "../lib/gates";

const ALL: GateName[] = [
  "X",
  "H",
  "Z",
];
const LIMIT = 10;

type GateBenchProps = {
  // circuit gates in order; the parent owns the circuit
  gates: GateName[];
  onChange: (gates: GateName[]) => void;
  // which buttons work; the rest are visible but broken
  allowed?: GateName[];
};

// Console with a one-qubit circuit: buttons place gates on the wire, clicking a gate in the circuit removes it.
// The simulator recomputes the arrow after every change.
export const GateBench = ({ gates, onChange, allowed = ALL }: GateBenchProps) => {
  const { bench } = useGatesContent();
  const arrow = arrowAfter(gates);

  return (
    <div className="bench">
      <div className="figure-body">
        <div className="dial-pair">
          <div className="dial-view">
            <TiltDial tilt={arrow.tilt} turn={arrow.turn} />
            <span className="dial-caption">{bench.side}</span>
          </div>
          <div className="dial-view">
            <TurnDial tilt={arrow.tilt} turn={arrow.turn} />
            <span className="dial-caption">{bench.top}</span>
          </div>
        </div>
        <ChanceBars zero={arrow.zero} />
      </div>
      {/* The circuit reads left to right in every language, including right-to-left scripts */}
      <div className="circuit" dir="ltr">
        <span className="circuit-start">0</span>
        <ol className="circuit-wire">
          {gates.map((gate, index) => {
            return (
              // biome-ignore lint/suspicious/noArrayIndexKey: a gate's position on the wire is its identity
              <li key={index}>
                <button
                  aria-label={fill(bench.remove, {
                    gate,
                  })}
                  className="circuit-gate"
                  onClick={() => {
                    onChange(
                      gates.filter((_, position) => {
                        return position !== index;
                      })
                    );
                  }}
                  type="button"
                >
                  {gate}
                </button>
              </li>
            );
          })}
          {gates.length < LIMIT ? <li aria-hidden="true" className="circuit-slot" /> : null}
        </ol>
        <svg aria-hidden="true" className="circuit-meter" viewBox="0 0 40 40">
          <path d="M8 27 A 12 12 0 0 1 32 27" />
          <line x1="20" x2="29" y1="27" y2="13" />
        </svg>
      </div>
      <div className="bench-controls">
        {ALL.map((gate) => {
          return (
            <button
              className="gate-key"
              disabled={!allowed.includes(gate) || gates.length >= LIMIT}
              key={gate}
              onClick={() => {
                onChange([
                  ...gates,
                  gate,
                ]);
              }}
              type="button"
            >
              {gate}
            </button>
          );
        })}
        <button
          className="task-button quiet"
          disabled={gates.length === 0}
          onClick={() => {
            onChange([]);
          }}
          type="button"
        >
          {bench.reset}
        </button>
        <span className="bench-hint">{bench.hint}</span>
      </div>
    </div>
  );
};
