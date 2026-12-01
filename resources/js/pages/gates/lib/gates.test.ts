import { expect, test } from "bun:test";
import { alignment, arrowAfter, momentAt, SCENE_GATES, STOPS, tipAt } from "./gates";

test("the three gates do what the chapter text promises", () => {
  expect(arrowAfter([]).zero).toBe(100);
  expect(
    arrowAfter([
      "X",
    ]).zero
  ).toBe(0);
  expect(
    arrowAfter([
      "H",
    ]).zero
  ).toBe(50);
  expect(
    arrowAfter([
      "H",
      "H",
    ]).zero
  ).toBe(100);
  expect(
    arrowAfter([
      "H",
      "Z",
    ]).zero
  ).toBe(50);
  expect(
    arrowAfter([
      "H",
      "Z",
      "H",
    ]).zero
  ).toBe(0);
});

test("H puts the arrow at the east of the equator, H and Z at the west, and X and H get there without Z", () => {
  expect(
    arrowAfter([
      "H",
    ]).turn
  ).toBe(0);
  expect(
    arrowAfter([
      "H",
      "Z",
    ]).turn
  ).toBe(180);
  expect(
    alignment(
      arrowAfter([
        "X",
        "H",
      ]),
      [
        -1,
        0,
        0,
      ]
    )
  ).toBeCloseTo(1);
});

test("at every stop the scene shows what the simulator computes", () => {
  // gates applied by the stop: look slightly before it, before the next segment begins
  const appliedBy = (stop: number): number => {
    return stop === 0 ? 0 : momentAt((stop - 0.001) / (STOPS - 1)).applied;
  };

  for (let stop = 0; stop < STOPS; stop++) {
    const moment = momentAt(stop / (STOPS - 1));
    const applied = appliedBy(stop);

    // at a stop the arrow is still: the rotation has either not started or already finished
    expect(moment.turning).toBeNull();

    const [x, y, z] = tipAt({
      applied,
      turning: null,
      ratio: 0,
    });
    const arrow = arrowAfter(SCENE_GATES.slice(0, applied));

    // scene: y up, z toward the viewer; simulator: z up
    expect(x).toBeCloseTo(arrow.vector[0]);
    expect(y).toBeCloseTo(arrow.vector[2]);
    expect(Math.abs(z)).toBeCloseTo(Math.abs(arrow.vector[1]));
  }

  expect(appliedBy(STOPS - 1)).toBe(SCENE_GATES.length);
  expect(arrowAfter(SCENE_GATES).zero).toBe(0);
});
