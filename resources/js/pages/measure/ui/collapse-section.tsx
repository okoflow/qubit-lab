import { lazy, useState } from "react";
import { useLocaleTag } from "@/shared/i18n";
import { Rich } from "@/shared/ui/rich";
import { Scrolly } from "@/widgets/scrolly";
import { useMeasureContent } from "../content";
import { onesAmong, SCENE_SERIES } from "../lib/shots";

const CollapseScene = lazy(() => {
  return import("./collapse-scene").then((module) => {
    return {
      default: module.CollapseScene,
    };
  });
});

// Chapter 2 scrolly scene: one measurement, then a thousand.
export const CollapseSection = () => {
  const { scene } = useMeasureContent();
  const tag = useLocaleTag();
  const [shots, setShots] = useState(0);
  const ones = onesAmong(SCENE_SERIES, shots);

  return (
    <Scrolly
      id="collapse"
      lines={scene.lines.map((line) => {
        return <Rich key={line} text={line} />;
      })}
      renderStage={({ progress, active }) => {
        return <CollapseScene active={active} onShots={setShots} progress={progress} />;
      }}
    >
      <div className="readout">
        <span className="readout-cell">
          <span className="readout-value action">{shots.toLocaleString(tag)}</span>
          <span className="readout-name">{scene.shots}</span>
        </span>
        <span className="readout-cell">
          <span className="readout-value zero">{(shots - ones).toLocaleString(tag)}</span>
          <span className="readout-name">{scene.zeros}</span>
        </span>
        <span className="readout-cell">
          <span className="readout-value one">{ones.toLocaleString(tag)}</span>
          <span className="readout-name">{scene.ones}</span>
        </span>
      </div>
    </Scrolly>
  );
};
