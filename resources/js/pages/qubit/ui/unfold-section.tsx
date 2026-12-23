import { lazy, useState } from "react";
import { useT } from "@/shared/i18n";
import { cn } from "@/shared/lib/cn";
import { Rich } from "@/shared/ui/rich";
import { Scrolly } from "@/widgets/scrolly";
import { useQubitContent } from "../content";
import type { Readout } from "./unfold-scene";

const UnfoldScene = lazy(() => {
  return import("./unfold-scene").then((module) => {
    return {
      default: module.UnfoldScene,
    };
  });
});

const TARGET = 75;
const TOLERANCE = 2;

// Chapter 1 scrolly scene: a switch unfolds into a sphere; at the end the reader grabs the arrow.
export const UnfoldSection = () => {
  const t = useT();
  const { scene } = useQubitContent();
  const [readout, setReadout] = useState<Readout>({
    chance: 100,
    controlled: false,
  });
  const solved = readout.controlled && Math.abs(readout.chance - TARGET) <= TOLERANCE;

  return (
    <Scrolly
      grabbable={readout.controlled}
      id="sphere"
      lines={scene.lines.map((line) => {
        return <Rich key={line} text={line} />;
      })}
      renderStage={({ progress, active }) => {
        return <UnfoldScene active={active} onReadout={setReadout} progress={progress} />;
      }}
    >
      <div className={cn("readout", solved && "solved")}>
        <span className="readout-cell">
          <span className="readout-value zero">{readout.chance}%</span>
          <span className="readout-name">{t("chance_zero")}</span>
        </span>
        <span className="readout-cell">
          <span className="readout-value one">{100 - readout.chance}%</span>
          <span className="readout-name">{t("chance_one")}</span>
        </span>
        <span className="readout-done">{solved ? scene.solved : ""}</span>
      </div>
    </Scrolly>
  );
};
