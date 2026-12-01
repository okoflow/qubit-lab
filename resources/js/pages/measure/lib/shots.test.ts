import { expect, test } from "bun:test";
import { measureSeries, onesAmong, phaseAt, SCENE_SERIES, SHOTS, shotsAt } from "./shots";

test("the scene's first answer is zero, as its text says", () => {
  expect(SCENE_SERIES[0]).toBe(0);
});

test("a thousand measurements of an arrow at 60° give about three zeros in four", () => {
  const zeros = SHOTS - onesAmong(SCENE_SERIES, SHOTS);

  expect(zeros).toBeGreaterThan(720);
  expect(zeros).toBeLessThan(780);
});

test("the series repeats with the same seed and depends on the tilt", () => {
  expect(measureSeries(60, 50, 9)).toEqual(measureSeries(60, 50, 9));
  expect(onesAmong(measureSeries(0, 200, 9), 200)).toBe(0);
  expect(onesAmong(measureSeries(180, 200, 9), 200)).toBe(200);
});

test("scrolling goes from zero measurements to one and then to a thousand", () => {
  expect(shotsAt(0)).toBe(0);
  expect(phaseAt(0)).toBe("prepared");
  expect(shotsAt(0.2)).toBe(1);
  expect(phaseAt(0.4)).toBe("first");
  expect(phaseAt(0.7)).toBe("series");
  expect(shotsAt(0.8)).toBe(SHOTS);
  expect(shotsAt(1)).toBe(SHOTS);
  expect(phaseAt(1)).toBe("done");
});
