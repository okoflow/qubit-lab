import { useState } from "react";
import type { Vec3 } from "@/shared/quantum";
import { ChoiceTask, TaskCard } from "@/shared/ui/task-card";
import { useGatesContent } from "../content";
import { alignment, arrowAfter, type GateName } from "../lib/gates";
import { GateBench } from "./gate-bench";

type BenchTaskProps = {
  number: number;
  text: {
    title: string;
    text: string;
    idle: string;
    done: string;
  };
  allowed: GateName[];
  // where the arrow must end up: x and y in the equatorial plane, z toward the «0» pole
  goal: Vec3;
};

// Console task: bring the arrow to the required direction using the allowed buttons.
const BenchTask = ({ number, text, allowed, goal }: BenchTaskProps) => {
  const [gates, setGates] = useState<GateName[]>([]);
  const done = alignment(arrowAfter(gates), goal) > 0.999;

  return (
    <TaskCard done={done} number={number} title={text.title}>
      <p className="task-text">{text.text}</p>
      <GateBench allowed={allowed} gates={gates} onChange={setGates} />
      <p aria-live="polite" className="task-verdict">
        {done ? text.done : text.idle}
      </p>
    </TaskCard>
  );
};

const SOUTH: Vec3 = [
  0,
  0,
  -1,
];
const WEST: Vec3 = [
  -1,
  0,
  0,
];

// Chapter 3 tasks: build the required rotation out of others.
export const Tasks = () => {
  const { tasks } = useGatesContent();

  return (
    <>
      <BenchTask
        allowed={[
          "H",
          "Z",
        ]}
        goal={SOUTH}
        number={1}
        text={tasks.noX}
      />
      <BenchTask
        allowed={[
          "X",
          "H",
        ]}
        goal={WEST}
        number={2}
        text={tasks.noZ}
      />
      <ChoiceTask number={3} right={1} text={tasks.hundred} />
    </>
  );
};
