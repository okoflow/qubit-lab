import { ChanceBars, TiltDial, TurnDial, zeroChance } from "@/entities/qubit-view";
import { TaskSlider } from "@/shared/ui/task-card";
import { useQubitContent } from "../content";

type TiltFigureProps = {
  // arrow tilt from the top, degrees
  tilt: number;
  onTilt: (tilt: number) => void;
};

// Flat inline figure: a cross-section of the sphere and outcome chances. No 3D needed here.
export const TiltFigure = ({ tilt, onTilt }: TiltFigureProps) => {
  const { angle } = useQubitContent();

  return (
    <figure className="figure">
      <div className="figure-body">
        <TiltDial tilt={tilt} />
        <ChanceBars zero={zeroChance(tilt)} />
      </div>
      <TaskSlider
        display={`${tilt}°`}
        label={angle.tiltLabel}
        max={180}
        min={0}
        onChange={onTilt}
        step={5}
        value={tilt}
      />
      <figcaption>{angle.caption}</figcaption>
    </figure>
  );
};

type TurnFigureProps = TiltFigureProps & {
  // turn around the vertical axis, degrees
  turn: number;
  onTurn: (turn: number) => void;
};

// Two views of one arrow: the side view shows tilt, the top view shows turn.
export const TurnFigure = ({ tilt, turn, onTilt, onTurn }: TurnFigureProps) => {
  const content = useQubitContent();

  return (
    <figure className="figure">
      <div className="figure-body">
        <div className="dial-pair">
          <div className="dial-view">
            <TiltDial tilt={tilt} turn={turn} />
            <span className="dial-caption">{content.turn.side}</span>
          </div>
          <div className="dial-view">
            <TurnDial tilt={tilt} turn={turn} />
            <span className="dial-caption">{content.turn.top}</span>
          </div>
        </div>
        <ChanceBars zero={zeroChance(tilt, turn)} />
      </div>
      <TaskSlider
        display={`${tilt}°`}
        label={content.angle.tiltLabel}
        max={180}
        min={0}
        onChange={onTilt}
        step={5}
        value={tilt}
      />
      <TaskSlider
        display={`${turn}°`}
        label={content.turn.turnLabel}
        max={360}
        min={0}
        onChange={onTurn}
        step={5}
        value={turn}
      />
      <figcaption>{content.turn.caption}</figcaption>
    </figure>
  );
};
