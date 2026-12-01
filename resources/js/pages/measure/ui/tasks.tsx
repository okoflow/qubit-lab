import { useState } from "react";
import { countZeros } from "@/entities/qubit-view";
import { fill } from "@/shared/i18n";
import { cn } from "@/shared/lib/cn";
import { ChoiceTask, TaskCard } from "@/shared/ui/task-card";
import { useMeasureContent } from "../content";

const BATCH = 20;
// In box A the arrow is below the equator, in box B above it
const BOXES = [
  {
    name: "A",
    tilt: 100,
    seed: 41,
  },
  {
    name: "B",
    tilt: 80,
    seed: 43,
  },
];
const HIGHER = 1;

// Task 1: two nearly identical arrows. They can only be told apart by gathering statistics.
const BoxesTask = () => {
  const text = useMeasureContent().tasks.boxes;
  const [batches, setBatches] = useState([
    0,
    0,
  ]);
  const [zeros, setZeros] = useState([
    0,
    0,
  ]);
  const [picked, setPicked] = useState<number | null>(null);
  const done = picked === HIGHER;

  const measure = (box: number) => {
    const settings = BOXES[box];

    if (!settings) {
      return;
    }

    const count = batches[box] ?? 0;
    const added = countZeros(settings.tilt, BATCH, settings.seed, count);

    setBatches(
      batches.map((value, index) => {
        return index === box ? value + 1 : value;
      })
    );
    setZeros(
      zeros.map((value, index) => {
        return index === box ? value + added : value;
      })
    );
  };

  const verdict = () => {
    if (picked === null) {
      return text.idle;
    }

    return done
      ? fill(text.right, {
          name: BOXES[HIGHER]?.name ?? "",
        })
      : text.wrong;
  };

  return (
    <TaskCard done={done} number={1} title={text.title}>
      <p className="task-text">{text.text}</p>
      <div className="task-boxes">
        {BOXES.map((box, index) => {
          const shots = (batches[index] ?? 0) * BATCH;

          return (
            <div className="task-box" key={box.name}>
              <span className="task-box-name">
                {fill(text.box, {
                  name: box.name,
                })}
              </span>
              <span className="task-box-tally">
                {shots === 0
                  ? text.empty
                  : fill(text.tally, {
                      zeros: zeros[index] ?? 0,
                      shots,
                    })}
              </span>
              <button
                className="task-button"
                onClick={() => {
                  measure(index);
                }}
                type="button"
              >
                {fill(text.measure, {
                  batch: BATCH,
                })}
              </button>
              <button
                aria-pressed={picked === index}
                className={cn("task-choice", picked === index && (index === HIGHER ? "right" : "wrong"))}
                onClick={() => {
                  setPicked(index);
                }}
                type="button"
              >
                {fill(text.pick, {
                  name: box.name,
                })}
              </button>
            </div>
          );
        })}
      </div>
      <p aria-live="polite" className="task-verdict">
        {verdict()}
      </p>
    </TaskCard>
  );
};

// Chapter 2 tasks: statistics and the irreversibility of measurement.
export const Tasks = () => {
  const { tasks } = useMeasureContent();

  return (
    <>
      <BoxesTask />
      <ChoiceTask number={2} right={1} text={tasks.again} />
      <ChoiceTask number={3} right={1} text={tasks.price} />
    </>
  );
};
