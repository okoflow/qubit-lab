import { type RefObject, useRef } from "react";
import { Vector3 } from "three";
import { QubitStage, type StageFrame } from "@/widgets/qubit-stage";
import { axisOf, momentAt, tipAt } from "../lib/gates";

export type GatesReadout = {
  // how many of the scene's gates have been applied
  applied: number;
  // chance of getting 0, whole percent
  chance: number;
};

type GatesSceneProps = {
  active: boolean;
  progress: RefObject<number>;
  onReadout: (readout: GatesReadout) => void;
};

// Chapter 3 scrolly scene: scrolling rotates the arrow around the axes of the X, H and Z gates.
export const GatesScene = ({ active, progress, onReadout }: GatesSceneProps) => {
  const sent = useRef("");

  const direct = (frame: StageFrame) => {
    const moment = momentAt(progress.current);

    frame.target.set(...tipAt(moment));
    // Scrolling sets the arrow position; the scene only smooths it
    frame.rate = 26;
    frame.trail = true;
    frame.axis = moment.turning ? new Vector3(...axisOf(moment.turning)) : null;

    const chance = Math.round(((1 + frame.tip.y) / 2) * 100);
    const signature = `${moment.applied}:${chance}`;

    if (signature !== sent.current) {
      sent.current = signature;
      onReadout({
        applied: moment.applied,
        chance,
      });
    }
  };

  return <QubitStage active={active} onFrame={direct} />;
};
