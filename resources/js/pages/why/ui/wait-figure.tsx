import { fill, useLocaleTag } from "@/shared/i18n";
import { TaskSlider } from "@/shared/ui/task-card";
import { useWhyContent } from "../content";
import { bruteForceSeconds, DAY_SECONDS, describeDuration, UNIVERSE_AGE_SECONDS, YEAR_SECONDS } from "../lib/duration";
import { BigNumberText } from "./big-number";

// Logarithmic scale: from a billionth of a second to 10^21 seconds
const SCALE_FROM = -9;
const SCALE_SPAN = 30;

const position = (seconds: number): number => {
  return Math.min(100, Math.max(0, ((Math.log10(seconds) - SCALE_FROM) / SCALE_SPAN) * 100));
};

// Where a leader line meets its label, in percent of the width: the outer labels hug the edges,
// the inner ones sit in the middle of equal columns
const anchorOf = (index: number, count: number): number => {
  if (index === 0) {
    return 1;
  }

  if (index === count - 1) {
    return 99;
  }

  return ((index + 0.5) / count) * 100;
};

type WaitFigureProps = {
  switches: number;
  onSwitches: (switches: number) => void;
};

// Inline figure: how long a full brute-force search takes at a billion checks per second.
export const WaitFigure = ({ switches, onSwitches }: WaitFigureProps) => {
  const { wait } = useWhyContent();
  const tag = useLocaleTag();
  const seconds = bruteForceSeconds(switches);
  const marks = [
    {
      label: wait.marks.second,
      seconds: 1,
    },
    {
      label: wait.marks.day,
      seconds: DAY_SECONDS,
    },
    {
      label: wait.marks.year,
      seconds: YEAR_SECONDS,
    },
    {
      label: wait.marks.universe,
      seconds: UNIVERSE_AGE_SECONDS,
    },
  ];

  return (
    <figure className="figure">
      <p className="wait-label">
        {fill(wait.figureLabel, {
          switches,
        })}
      </p>
      <p className="wait-value">
        <BigNumberText value={describeDuration(seconds, tag, wait)} />
      </p>
      <div className="wait-scale">
        <span
          className="wait-fill"
          style={{
            inlineSize: `${position(seconds)}%`,
          }}
        />
        {marks.map((mark) => {
          return (
            <span
              className="wait-mark"
              key={mark.label}
              style={{
                insetInlineStart: `${position(mark.seconds)}%`,
              }}
            >
              {mark.label}
            </span>
          );
        })}
      </div>
      {/* On a phone the marks sit too close for their labels: the labels move into an even row joined by leader lines */}
      <div aria-hidden="true" className="wait-leaders">
        <svg aria-hidden="true" className="wait-leader-lines" preserveAspectRatio="none" viewBox="0 0 100 24">
          {marks.map((mark, index) => {
            const tick = position(mark.seconds);
            const anchor = anchorOf(index, marks.length);

            return <path d={`M${tick} 0 V5 L${anchor} 19 V24`} key={mark.label} />;
          })}
        </svg>
        <div className="wait-leader-labels">
          {marks.map((mark) => {
            return <span key={mark.label}>{mark.label}</span>;
          })}
        </div>
      </div>
      <TaskSlider
        display={String(switches)}
        label={wait.switchesLabel}
        max={100}
        min={1}
        onChange={onSwitches}
        value={switches}
      />
      <figcaption>{wait.caption}</figcaption>
    </figure>
  );
};
