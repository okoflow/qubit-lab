import { type RefObject, useRef } from "react";
import { Vector3 } from "three";
import { QubitStage, type StageFrame } from "@/widgets/qubit-stage";
import { firstShotFlash, PREPARED_TILT, phaseAt, SCENE_SERIES, shotsAt } from "../lib/shots";
import { type SparkSource, Sparks } from "./sparks";

const PREPARED = new Vector3(Math.sin((PREPARED_TILT * Math.PI) / 180), Math.cos((PREPARED_TILT * Math.PI) / 180), 0);

// The pole the arrow snaps to on measurement number `shot` (1-based)
const poleOf = (shot: number): number => {
  return SCENE_SERIES[shot - 1] === 1 ? -1 : 1;
};

type CollapseSceneProps = {
  active: boolean;
  progress: RefObject<number>;
  onShots: (shots: number) => void;
};

// Chapter 2 scrolly scene: a question snaps the arrow to a pole; then a series of a thousand questions.
export const CollapseScene = ({ active, progress, onShots }: CollapseSceneProps) => {
  const sent = useRef(-1);
  const sparks = useRef<SparkSource>({
    shot: 0,
    pole: 1,
  });

  const direct = (frame: StageFrame) => {
    const value = progress.current;
    const phase = phaseAt(value);
    const shots = shotsAt(value);

    if (phase === "first") {
      frame.target.set(0, poleOf(1), 0);
      frame.rate = 14;
      frame.ghost = PREPARED;
      frame.flash = firstShotFlash(value);
    } else if (phase === "series") {
      // Within the series the arrow is prepared and measured in a loop; the pause between questions is a fraction of a second
      const beat = (frame.time * 2.4) % 1;
      const asked = beat > 0.4;

      frame.target.copy(asked ? new Vector3(0, poleOf(shots), 0) : PREPARED);
      frame.rate = 22;
      frame.ghost = asked ? PREPARED : null;
      frame.flash = asked ? Math.max(0, 1 - (beat - 0.4) * 5) * 0.6 : 0;
    } else {
      frame.target.copy(PREPARED);
    }

    if (shots !== sent.current) {
      sent.current = shots;
      sparks.current = {
        shot: shots,
        pole: shots > 0 ? poleOf(shots) : 1,
      };
      onShots(shots);
    }
  };

  return (
    <QubitStage active={active} onFrame={direct}>
      <Sparks source={sparks} />
    </QubitStage>
  );
};
