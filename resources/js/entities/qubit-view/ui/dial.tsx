const RADIUS = 96;
const CENTER = 130;

const toRadians = (degrees: number): number => {
  return (degrees * Math.PI) / 180;
};

type TiltDialProps = {
  // arrow tilt from the top, degrees
  tilt: number;
  // turn around the vertical axis, degrees
  turn?: number;
  // tilt of the «real» arrow revealed after checking
  ghost?: number | undefined;
};

// Side view of the sphere: shows the height of the arrow tip, which sets the chances.
export const TiltDial = ({ tilt, turn = 0, ghost }: TiltDialProps) => {
  const tipX = CENTER + RADIUS * Math.sin(toRadians(tilt)) * Math.cos(toRadians(turn));
  const tipY = CENTER - RADIUS * Math.cos(toRadians(tilt));
  const arcX = CENTER + 30 * Math.sin(toRadians(tilt));
  const arcY = CENTER - 30 * Math.cos(toRadians(tilt));

  return (
    <svg aria-hidden="true" className="dial" viewBox="0 0 260 260">
      <circle className="dial-ring" cx={CENTER} cy={CENTER} r={RADIUS} />
      <line className="dial-axis" x1={CENTER} x2={CENTER} y1={CENTER - RADIUS} y2={CENTER + RADIUS} />
      <line className="dial-axis" x1={CENTER - RADIUS} x2={CENTER + RADIUS} y1={CENTER} y2={CENTER} />
      <line className="dial-drop" x1={tipX} x2={CENTER} y1={tipY} y2={tipY} />
      {turn === 0 ? <path className="dial-arc" d={`M ${CENTER} ${CENTER - 30} A 30 30 0 0 1 ${arcX} ${arcY}`} /> : null}
      {ghost === undefined ? null : (
        <line
          className="dial-ghost"
          x1={CENTER}
          x2={CENTER + RADIUS * Math.sin(toRadians(ghost))}
          y1={CENTER}
          y2={CENTER - RADIUS * Math.cos(toRadians(ghost))}
        />
      )}
      <line className="dial-arrow" x1={CENTER} x2={tipX} y1={CENTER} y2={tipY} />
      <circle className="dial-tip" cx={tipX} cy={tipY} r={7} />
      <circle className="dial-zero" cx={CENTER} cy={CENTER - RADIUS} r={4.5} />
      <circle className="dial-one" cx={CENTER} cy={CENTER + RADIUS} r={4.5} />
      <text className="dial-label" textAnchor="middle" x={CENTER} y={CENTER - RADIUS - 12}>
        0
      </text>
      <text className="dial-label" textAnchor="middle" x={CENTER} y={CENTER + RADIUS + 24}>
        1
      </text>
    </svg>
  );
};

type TurnDialProps = {
  tilt: number;
  turn: number;
};

// The same sphere from above: shows the arrow's turn around the vertical axis.
export const TurnDial = ({ tilt, turn }: TurnDialProps) => {
  const reach = RADIUS * Math.sin(toRadians(tilt));
  const tipX = CENTER + reach * Math.cos(toRadians(turn));
  const tipY = CENTER - reach * Math.sin(toRadians(turn));

  return (
    <svg aria-hidden="true" className="dial" viewBox="0 0 260 260">
      <circle className="dial-ring" cx={CENTER} cy={CENTER} r={RADIUS} />
      <circle className="dial-orbit" cx={CENTER} cy={CENTER} r={Math.max(reach, 0.5)} />
      <line className="dial-axis" x1={CENTER} x2={CENTER} y1={CENTER - RADIUS} y2={CENTER + RADIUS} />
      <line className="dial-axis" x1={CENTER - RADIUS} x2={CENTER + RADIUS} y1={CENTER} y2={CENTER} />
      <line className="dial-arrow" x1={CENTER} x2={tipX} y1={CENTER} y2={tipY} />
      <circle className="dial-tip" cx={tipX} cy={tipY} r={7} />
    </svg>
  );
};
