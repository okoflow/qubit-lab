import { lazy, useState } from "react";
import { useLocaleTag } from "@/shared/i18n";
import { Rich } from "@/shared/ui/rich";
import { Scrolly } from "@/widgets/scrolly";
import { useWhyContent } from "../content";
import { comparisonFor, variantsOf } from "../lib/doubling";
import { BigNumberText } from "./big-number";

const DoublingScene = lazy(() => {
  return import("./doubling-scene").then((module) => {
    return {
      default: module.DoublingScene,
    };
  });
});

// Prologue scrolly scene: doubling that outgrows the screen.
export const DoublingSection = () => {
  const { scene } = useWhyContent();
  const tag = useLocaleTag();
  const [switches, setSwitches] = useState(1);
  const comparison = comparisonFor(switches);
  const comparisons = {
    atoms: scene.moreThanAtoms,
    seconds: scene.moreThanSeconds,
  };

  return (
    <Scrolly
      id="doubling"
      lines={scene.lines.map((line) => {
        return <Rich key={line} text={line} />;
      })}
      renderStage={({ progress, active }) => {
        return <DoublingScene active={active} onSwitches={setSwitches} progress={progress} />;
      }}
    >
      <div className="readout">
        <span className="readout-cell">
          <span className="readout-value action">{switches}</span>
          <span className="readout-name">{scene.switches}</span>
        </span>
        <span className="readout-cell">
          <span className="readout-value zero">
            <BigNumberText value={variantsOf(switches, tag)} />
          </span>
          <span className="readout-name">{scene.variants}</span>
        </span>
        <span className="readout-done">{comparison ? comparisons[comparison] : ""}</span>
      </div>
    </Scrolly>
  );
};
