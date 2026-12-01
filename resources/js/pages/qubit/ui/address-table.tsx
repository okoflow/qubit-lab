import { useQubitContent } from "../content";

// The four named points of the sphere: tilt and turn in degrees; no turn means a pole
const POINTS: {
  name: string;
  tilt: number;
  turn?: number;
}[] = [
  {
    name: "|0⟩",
    tilt: 0,
  },
  {
    name: "|1⟩",
    tilt: 180,
  },
  {
    name: "|+⟩",
    tilt: 90,
    turn: 0,
  },
  {
    name: "|−⟩",
    tilt: 90,
    turn: 180,
  },
];

// Addresses of the named points: two angles fully define the arrow.
export const AddressTable = () => {
  const { address } = useQubitContent();

  return (
    <table className="formula-table">
      <thead>
        <tr>
          <th scope="col">{address.name}</th>
          <th scope="col">{address.tilt}</th>
          <th scope="col">{address.turn}</th>
        </tr>
      </thead>
      <tbody>
        {POINTS.map((point) => {
          return (
            <tr key={point.name}>
              <td>
                <span className="formula" dir="ltr">
                  {point.name}
                </span>
              </td>
              <td>{point.tilt}°</td>
              <td>{point.turn === undefined ? address.any : `${point.turn}°`}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
};
