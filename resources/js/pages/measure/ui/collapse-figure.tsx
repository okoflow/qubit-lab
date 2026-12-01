import { useState } from "react";
import { TiltDial } from "@/entities/qubit-view";
import { fill } from "@/shared/i18n";
import { TaskSlider } from "@/shared/ui/task-card";
import { useMeasureContent } from "../content";
import { measureSeries } from "../lib/shots";

type CollapseFigureProps = {
  // tilt of the prepared arrow, degrees
  tilt: number;
  onTilt: (tilt: number) => void;
};

// Inline figure: the same arrow is measured many times in a row. Only the first answer is random.
export const CollapseFigure = ({ tilt, onTilt }: CollapseFigureProps) => {
  const { collapse } = useMeasureContent();
  const [prepared, setPrepared] = useState(0);
  const [asked, setAsked] = useState(0);
  // The first measurement of the prepared arrow decides the outcome; each new preparation is a new draw
  const outcome = measureSeries(tilt, 1, 101 + prepared)[0] ?? 0;
  const answered = asked > 0;

  return (
    <figure className="figure">
      <div className="figure-body">
        <TiltDial ghost={answered ? tilt : undefined} tilt={answered ? outcome * 180 : tilt} />
        <div className="task-controls">
          <div className="figure-buttons">
            <button
              className="task-button"
              onClick={() => {
                setAsked(Math.min(asked + 1, 12));
              }}
              type="button"
            >
              {collapse.measure}
            </button>
            <button
              className="task-button quiet"
              onClick={() => {
                setPrepared(prepared + 1);
                setAsked(0);
              }}
              type="button"
            >
              {collapse.prepare}
            </button>
          </div>
          <p aria-live="polite" className="task-verdict">
            {answered
              ? fill(collapse.answers, {
                  answers: Array.from(
                    {
                      length: asked,
                    },
                    () => {
                      return outcome;
                    }
                  ).join(" "),
                })
              : collapse.idle}
          </p>
        </div>
      </div>
      <TaskSlider
        display={`${tilt}°`}
        label={collapse.tiltLabel}
        max={180}
        min={0}
        onChange={(value) => {
          // A different tilt is a different arrow: previous answers do not apply to it
          onTilt(value);
          setAsked(0);
        }}
        step={5}
        value={tilt}
      />
      <figcaption>{collapse.caption}</figcaption>
    </figure>
  );
};
