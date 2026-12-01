import { useState } from "react";
import { countZeros, TiltDial } from "@/entities/qubit-view";
import { fill } from "@/shared/i18n";
import { ChoiceTask, TaskCard, TaskSlider } from "@/shared/ui/task-card";
import { useQubitContent } from "../content";

const SHOTS = 1000;
const WANTED = 900;
const SLACK = 20;

// Task 1: the chances are hidden; set the arrow by calculation or intuition and check it with measurements.
const TargetTask = () => {
  const text = useQubitContent().tasks.target;
  const [tilt, setTilt] = useState(90);
  const [runs, setRuns] = useState(0);
  const [zeros, setZeros] = useState<number | null>(null);
  const done = zeros !== null && Math.abs(zeros - WANTED) <= SLACK;

  const measure = () => {
    setZeros(countZeros(tilt, SHOTS, 11, runs));
    setRuns(runs + 1);
  };

  const verdict = () => {
    if (zeros === null) {
      return text.idle;
    }

    const numbers = {
      zeros,
      shots: SHOTS,
    };

    if (done) {
      return fill(text.hit, numbers);
    }

    return fill(zeros > WANTED ? text.high : text.low, numbers);
  };

  return (
    <TaskCard done={done} number={1} title={text.title}>
      <p className="task-text">{text.text}</p>
      <div className="task-body">
        <TiltDial tilt={tilt} />
        <div className="task-controls">
          <TaskSlider display={`${tilt}°`} label={text.slider} max={180} min={0} onChange={setTilt} value={tilt} />
          <button className="task-button" onClick={measure} type="button">
            {text.button}
          </button>
          <p aria-live="polite" className="task-verdict">
            {verdict()}
          </p>
        </div>
      </div>
    </TaskCard>
  );
};

const HIDDEN = 112;
const BATCH = 50;
const CLOSE = 8;

// Task 2: the arrow is hidden and only measurements reveal it. The more of them, the better the estimate.
const GuessTask = () => {
  const text = useQubitContent().tasks.guess;
  const [guess, setGuess] = useState(90);
  const [batches, setBatches] = useState(0);
  const [zeros, setZeros] = useState(0);
  const [checked, setChecked] = useState(false);
  const shots = batches * BATCH;
  const done = checked && Math.abs(guess - HIDDEN) <= CLOSE;

  const measure = () => {
    setZeros(zeros + countZeros(HIDDEN, BATCH, 23, batches));
    setBatches(batches + 1);
    setChecked(false);
  };

  const verdict = () => {
    if (done) {
      return fill(text.hit, {
        hidden: HIDDEN,
      });
    }

    if (checked) {
      return text.miss;
    }

    if (shots === 0) {
      return text.idle;
    }

    return fill(text.tally, {
      shots,
      zeros,
      percent: Math.round((zeros / shots) * 100),
    });
  };

  return (
    <TaskCard done={done} number={2} title={text.title}>
      <p className="task-text">
        {fill(text.text, {
          close: CLOSE,
        })}
      </p>
      <div className="task-body">
        <TiltDial ghost={done ? HIDDEN : undefined} tilt={guess} />
        <div className="task-controls">
          <button className="task-button" onClick={measure} type="button">
            {fill(text.measure, {
              batch: BATCH,
            })}
          </button>
          <TaskSlider
            display={`${guess}°`}
            label={text.slider}
            max={180}
            min={0}
            onChange={(value) => {
              setGuess(value);
              setChecked(false);
            }}
            value={guess}
          />
          <button
            className="task-button quiet"
            disabled={shots === 0}
            onClick={() => {
              setChecked(true);
            }}
            type="button"
          >
            {text.check}
          </button>
          <p aria-live="polite" className="task-verdict">
            {verdict()}
          </p>
        </div>
      </div>
    </TaskCard>
  );
};

// End-of-chapter tasks: optional, no points, using the same figures as the text.
export const Tasks = () => {
  const content = useQubitContent();

  return (
    <>
      <TargetTask />
      <GuessTask />
      <ChoiceTask number={3} right={1} text={content.tasks.turn} />
    </>
  );
};
