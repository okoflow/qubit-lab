import { type RefObject, useRef } from "react";
import type { Vector3 } from "three";
import { QubitStage, type StageFrame } from "@/widgets/qubit-stage";
import { CONTROL_START, guidedDirection, isBitPhase, unfoldAt } from "../lib/unfold-timeline";

export type Readout = {
  // chance of measuring 0, whole percent
  chance: number;
  controlled: boolean;
};

type UnfoldSceneProps = {
  active: boolean;
  progress: RefObject<number>;
  onReadout: (readout: Readout) => void;
};

// Chapter 1 scrolly scene: the «0—1» rail stretches into a sphere, scrolling drives the arrow, and at the end the reader takes over.
export const UnfoldScene = ({ active, progress, onReadout }: UnfoldSceneProps) => {
  const chosen = useRef<Vector3 | null>(null);
  const sent = useRef("");

  const direct = (frame: StageFrame) => {
    const value = progress.current;
    const controlled = value >= CONTROL_START;

    if (!controlled) {
      chosen.current = null;
    }

    if (chosen.current) {
      frame.target.copy(chosen.current);
    } else {
      frame.target.set(...guidedDirection(value, frame.time));
    }

    frame.unfold = unfoldAt(value);
    frame.rate = isBitPhase(value) ? 16 : 7;
    frame.handle = controlled;
    frame.trail = frame.unfold >= 0.6;

    const chance = Math.round(((1 + frame.tip.y) / 2) * 100);
    const signature = `${chance}:${controlled}`;

    if (signature !== sent.current) {
      sent.current = signature;
      onReadout({
        chance,
        controlled,
      });
    }
  };

  const drag = (direction: Vector3 | null) => {
    if (direction && progress.current >= CONTROL_START) {
      chosen.current = direction;
    }
  };

  return <QubitStage active={active} onDrag={drag} onFrame={direct} />;
};
