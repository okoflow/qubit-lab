import { ChanceBars, TiltDial, zeroChance } from "@/entities/qubit-view";
import { useNumber } from "@/shared/i18n";
import { TaskSlider } from "@/shared/ui/task-card";
import { useMeasureContent } from "../content";

type AmplitudeFigureProps = {
  // arrow tilt from the top, degrees
  tilt: number;
  onTilt: (tilt: number) => void;
};

const toRadians = (degrees: number): number => {
  return (degrees * Math.PI) / 180;
};

// Arrow tilt, two amplitudes and their squares in one figure: the half-angle rule in numbers.
export const AmplitudeFigure = ({ tilt, onTilt }: AmplitudeFigureProps) => {
  const { half } = useMeasureContent();
  const number = useNumber();
  const halfAngle = number(tilt / 2, 1);
  const zeroAmplitude = Math.cos(toRadians(tilt / 2));
  const oneAmplitude = Math.sin(toRadians(tilt / 2));

  return (
    <figure className="figure">
      <div className="figure-body">
        <TiltDial tilt={tilt} />
        <div className="amplitude-readout" dir="ltr">
          <span>
            α = cos({halfAngle}°) = {number(zeroAmplitude)}
          </span>
          <span>α² = {number(zeroAmplitude ** 2)}</span>
          <span>
            β = sin({halfAngle}°) = {number(oneAmplitude)}
          </span>
          <span>β² = {number(oneAmplitude ** 2)}</span>
        </div>
        <ChanceBars zero={zeroChance(tilt)} />
      </div>
      <TaskSlider display={`${tilt}°`} label={half.label} max={180} min={0} onChange={onTilt} step={5} value={tilt} />
      <figcaption>{half.caption}</figcaption>
    </figure>
  );
};
