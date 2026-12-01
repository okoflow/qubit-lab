import { type ReactNode, useState } from "react";
import { useT } from "@/shared/i18n";
import { cn } from "@/shared/lib/cn";

type TaskCardProps = {
  number: number;
  title: string;
  done: boolean;
  children: ReactNode;
};

// Task card at the end of a chapter: the same dark window as the figures. No points or penalties.
export const TaskCard = ({ number, title, done, children }: TaskCardProps) => {
  const t = useT();

  return (
    <section className={cn("task", done && "done")}>
      <header className="task-head">
        <span className="task-number">{number}</span>
        <h4 className="task-title">{title}</h4>
        <span className="task-state">{done ? t("task_done") : t("task_open")}</span>
      </header>
      {children}
    </section>
  );
};

type TaskSliderProps = {
  label: string;
  // the value with its unit, as shown to the reader
  display: string;
  value: number;
  min: number;
  max: number;
  // how much the «−» and «+» buttons change the value, and the slider's own step
  step?: number;
  onChange: (value: number) => void;
};

// Slider with step buttons: drag the value, or change it one step at a time without aiming.
// The same control drives the figures in chapter text.
export const TaskSlider = ({ label, display, value, min, max, step = 1, onChange }: TaskSliderProps) => {
  const move = (delta: number) => {
    onChange(Math.min(max, Math.max(min, value + delta)));
  };

  return (
    <div className="task-slider">
      <label className="task-slider-label">
        <span>
          {label}: <b>{display}</b>
        </span>
        <input
          max={max}
          min={min}
          onChange={(event) => {
            onChange(Number(event.target.value));
          }}
          step={step}
          type="range"
          value={value}
        />
      </label>
      <button
        aria-label={`${label} −${step}`}
        className="task-step"
        disabled={value <= min}
        onClick={() => {
          move(-step);
        }}
        type="button"
      >
        −
      </button>
      <button
        aria-label={`${label} +${step}`}
        className="task-step"
        disabled={value >= max}
        onClick={() => {
          move(step);
        }}
        type="button"
      >
        +
      </button>
    </div>
  );
};

type ChoiceTaskProps = {
  number: number;
  text: {
    title: string;
    text: string;
    // options in a fixed order; each has its own explanation
    choices: {
      text: string;
      reply: string;
    }[];
  };
  // index of the correct option
  right: number;
};

// Multiple-choice task: guessing does not help, because every answer is explained, including wrong ones.
export const ChoiceTask = ({ number, text, right }: ChoiceTaskProps) => {
  const [picked, setPicked] = useState<number | null>(null);

  return (
    <TaskCard done={picked === right} number={number} title={text.title}>
      <p className="task-text">{text.text}</p>
      <div className="task-choices">
        {text.choices.map((option, index) => {
          return (
            <button
              aria-pressed={picked === index}
              className={cn("task-choice", picked === index && (index === right ? "right" : "wrong"))}
              key={option.text}
              onClick={() => {
                setPicked(index);
              }}
              type="button"
            >
              {option.text}
            </button>
          );
        })}
      </div>
      <p aria-live="polite" className="task-verdict">
        {picked === null ? "" : text.choices[picked]?.reply}
      </p>
    </TaskCard>
  );
};
