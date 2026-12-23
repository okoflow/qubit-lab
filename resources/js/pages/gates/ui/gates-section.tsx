import { lazy, useState } from "react";
import { useT } from "@/shared/i18n";
import { cn } from "@/shared/lib/cn";
import { Rich } from "@/shared/ui/rich";
import { Scrolly } from "@/widgets/scrolly";
import { useGatesContent } from "../content";
import { SCENE_GATES } from "../lib/gates";
import type { GatesReadout } from "./gates-scene";

const GatesScene = lazy(() => {
  return import("./gates-scene").then((module) => {
    return {
      default: module.GatesScene,
    };
  });
});

// Chapter 3 scrolly scene: seven gates in a row, from zero to one without using X.
export const GatesSection = () => {
  const t = useT();
  const { scene } = useGatesContent();
  const [readout, setReadout] = useState<GatesReadout>({
    applied: 0,
    chance: 100,
  });

  return (
    <Scrolly
      id="rotations"
      lines={scene.lines.map((line) => {
        return <Rich key={line} text={line} />;
      })}
      renderStage={({ progress, active }) => {
        return <GatesScene active={active} onReadout={setReadout} progress={progress} />;
      }}
    >
      <div className="readout">
        <span className="gate-chips">
          {SCENE_GATES.map((gate, index) => {
            return (
              // biome-ignore lint/suspicious/noArrayIndexKey: the scene's gates come in a fixed order
              <span className={cn("gate-chip", index < readout.applied && "done")} key={index}>
                {gate}
              </span>
            );
          })}
        </span>
        <span className="readout-cell">
          <span className="readout-value zero">{readout.chance}%</span>
          <span className="readout-name">{t("chance_zero")}</span>
        </span>
        <span className="readout-cell">
          <span className="readout-value one">{100 - readout.chance}%</span>
          <span className="readout-name">{t("chance_one")}</span>
        </span>
      </div>
    </Scrolly>
  );
};
