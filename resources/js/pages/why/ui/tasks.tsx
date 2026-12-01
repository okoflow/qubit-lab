import { useState } from "react";
import { fill, useLocaleTag } from "@/shared/i18n";
import { cn } from "@/shared/lib/cn";
import { TaskCard, TaskSlider } from "@/shared/ui/task-card";
import { useWhyContent } from "../content";
import { bruteForceSeconds, durationText } from "../lib/duration";

const SECRET = [
  true,
  false,
  true,
];
const CLOSED = [
  false,
  false,
  false,
];

// Task 1: the lock opens with one of eight settings; brute force by hand.
const LockTask = () => {
  const text = useWhyContent().tasks.lock;
  const [switches, setSwitches] = useState(CLOSED);
  const [tried, setTried] = useState<string[]>([]);
  const [open, setOpen] = useState(false);

  const flip = (target: number) => {
    setSwitches(
      switches.map((on, index) => {
        return index === target ? !on : on;
      })
    );
  };

  const attempt = () => {
    const code = switches.join();

    if (!tried.includes(code)) {
      setTried([
        ...tried,
        code,
      ]);
    }

    setOpen(code === SECRET.join());
  };

  const verdict = () => {
    if (tried.length === 0) {
      return text.idle;
    }

    return fill(open ? text.open : text.miss, {
      tried: tried.length,
    });
  };

  return (
    <TaskCard done={open} number={1} title={text.title}>
      <p className="task-text">{text.text}</p>
      <div className="task-switches">
        {switches.map((on, index) => {
          return (
            <button
              aria-pressed={on}
              className={cn("task-switch", on && "on")}
              // biome-ignore lint/suspicious/noArrayIndexKey: the lock's switches stay in their places
              key={index}
              onClick={() => {
                flip(index);
              }}
              type="button"
            >
              {on ? "1" : "0"}
            </button>
          );
        })}
        <button className="task-button" onClick={attempt} type="button">
          {text.check}
        </button>
      </div>
      <p aria-live="polite" className="task-verdict">
        {verdict()}
      </p>
    </TaskCard>
  );
};

// Correct answers in content order: whether a quantum computer helps
const HELPS = [
  true,
  false,
  true,
  true,
  false,
];

// Task 2: where a quantum computer helps and where it does not. Every answer is explained.
const SortTask = () => {
  const text = useWhyContent().tasks.sort;
  const [answers, setAnswers] = useState<Record<number, boolean>>({});
  const done = HELPS.every((helps, index) => {
    return answers[index] === helps;
  });

  return (
    <TaskCard done={done} number={2} title={text.title}>
      <p className="task-text">{text.text}</p>
      <ul className="task-cases">
        {text.cases.map((item, index) => {
          const answer = answers[index];
          const helps = HELPS[index];

          return (
            <li className="task-case" key={item.text}>
              <span className="task-case-text">{item.text}</span>
              <span className="task-choices">
                {[
                  true,
                  false,
                ].map((option) => {
                  return (
                    <button
                      aria-pressed={answer === option}
                      className={cn("task-choice", answer === option && (option === helps ? "right" : "wrong"))}
                      key={String(option)}
                      onClick={() => {
                        setAnswers({
                          ...answers,
                          [index]: option,
                        });
                      }}
                      type="button"
                    >
                      {option ? text.helps : text.useless}
                    </button>
                  );
                })}
              </span>
              <span aria-live="polite" className="task-case-reply">
                {answer === undefined ? "" : `${answer === helps ? "" : `${text.wrong} `}${item.reply}`}
              </span>
            </li>
          );
        })}
      </ul>
    </TaskCard>
  );
};

const LIMIT = 65;

// Task 3: find the lock length at which brute force no longer fits in a thousand years.
// The duration is shown right under the slider, so no mental math is needed.
const LimitTask = () => {
  const content = useWhyContent();
  const text = content.tasks.limit;
  const tag = useLocaleTag();
  const [switches, setSwitches] = useState(30);
  const duration = durationText(bruteForceSeconds(switches), tag, content.wait);
  // Solved only while the slider stands on the answer: dragging across it on the way is not an answer
  const solved = switches === LIMIT;

  const verdict = () => {
    if (solved) {
      return text.hit;
    }

    return switches < LIMIT ? text.low : text.high;
  };

  return (
    <TaskCard done={solved} number={3} title={text.title}>
      <p className="task-text">{text.text}</p>
      <div className="task-controls">
        <TaskSlider
          display={String(switches)}
          label={text.slider}
          max={100}
          min={20}
          onChange={setSwitches}
          value={switches}
        />
        <p aria-live="polite" className="task-verdict">
          {fill(verdict(), {
            duration,
          })}
        </p>
      </div>
    </TaskCard>
  );
};

// Prologue tasks: optional, no points.
export const Tasks = () => {
  return (
    <>
      <LockTask />
      <SortTask />
      <LimitTask />
    </>
  );
};
