import { useState } from "react";
import { zeroChance } from "@/entities/qubit-view";
import { fill, useLocaleTag } from "@/shared/i18n";
import { useMeasureContent } from "../content";
import { measureSeries } from "../lib/shots";

const LIMIT = 2000;
const WIDTH = 520;
const HEIGHT = 200;
const STEPS = [
  1,
  10,
  100,
];

// Horizontal axis is the log of the number of measurements: from 1 to LIMIT
const across = (shot: number): number => {
  return (Math.log10(shot) / Math.log10(LIMIT)) * WIDTH;
};

const along = (share: number): number => {
  return HEIGHT - share * HEIGHT;
};

type ConvergeFigureProps = {
  // arrow tilt, degrees
  tilt: number;
};

// Inline figure: the share of zeros as measurements accumulate. It swings at first, then converges to the chance.
export const ConvergeFigure = ({ tilt }: ConvergeFigureProps) => {
  const { converge } = useMeasureContent();
  const tag = useLocaleTag();
  const [shots, setShots] = useState(0);
  const [run, setRun] = useState(0);
  const series = measureSeries(tilt, shots, 301 + run);
  const truth = zeroChance(tilt) / 100;
  let zeros = 0;
  const path = series
    .map((outcome, index) => {
      zeros += 1 - outcome;

      return `${index === 0 ? "M" : "L"} ${across(index + 1).toFixed(1)} ${along(zeros / (index + 1)).toFixed(1)}`;
    })
    .join(" ");

  return (
    <figure className="figure">
      <div className="converge-head">
        <span className="readout-cell">
          <span className="readout-value action">{shots.toLocaleString(tag)}</span>
          <span className="readout-name">{converge.shots}</span>
        </span>
        <span className="readout-cell">
          <span className="readout-value zero">{shots === 0 ? "—" : `${Math.round((zeros / shots) * 100)}%`}</span>
          <span className="readout-name">{converge.share}</span>
        </span>
        <span className="readout-cell">
          <span className="readout-value soft">{Math.round(truth * 100)}%</span>
          <span className="readout-name">{converge.truth}</span>
        </span>
      </div>
      <svg aria-hidden="true" className="converge" viewBox={`-4 -8 ${WIDTH + 8} ${HEIGHT + 16}`}>
        {[
          1,
          10,
          100,
          1000,
        ].map((mark) => {
          return <line className="dial-axis" key={mark} x1={across(mark)} x2={across(mark)} y1={0} y2={HEIGHT} />;
        })}
        <line className="dial-axis" x1={0} x2={WIDTH} y1={HEIGHT} y2={HEIGHT} />
        <line className="dial-ghost" x1={0} x2={WIDTH} y1={along(truth)} y2={along(truth)} />
        <path className="converge-line" d={path} />
      </svg>
      <div className="figure-buttons">
        {STEPS.map((step) => {
          return (
            <button
              className="task-button"
              disabled={shots >= LIMIT}
              key={step}
              onClick={() => {
                setShots(Math.min(LIMIT, shots + step));
              }}
              type="button"
            >
              {fill(converge.add, {
                count: step,
              })}
            </button>
          );
        })}
        <button
          className="task-button quiet"
          onClick={() => {
            setShots(0);
            setRun(run + 1);
          }}
          type="button"
        >
          {converge.reset}
        </button>
      </div>
      <figcaption>{converge.caption}</figcaption>
    </figure>
  );
};
