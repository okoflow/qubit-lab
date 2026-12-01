import { expect, test } from "bun:test";
import { comparisonFor, STOPS, switchesAt, variantsOf } from "./doubling";
import { bruteForceSeconds, describeDuration, durationText } from "./duration";

const WORDS = {
  instant: "меньше секунды",
  universe: "{times} × возраст Вселенной",
};

test("the scene starts with one switch and ends with three hundred", () => {
  expect(switchesAt(0)).toBe(1);
  expect(switchesAt(1)).toBe(300);
  expect(switchesAt(1 / (STOPS - 1))).toBeCloseTo(3);
});

test("the number of options is readable both small and huge", () => {
  expect(variantsOf(10, "ru-RU").text.replace(/\s/g, "")).toBe("1024");
  expect(variantsOf(10, "en-US").text).toBe("1,024");
  expect(variantsOf(60, "ru-RU").exponent).toBe(18);
  expect(variantsOf(300, "ru-RU").exponent).toBe(90);
});

test("comparisons appear where the numbers justify them", () => {
  // 2^60 ≈ 1.15·10^18 > 4.35·10^17 seconds; 2^266 ≈ 1.2·10^80
  expect(comparisonFor(59)).toBeNull();
  expect(comparisonFor(60)).toBe("seconds");
  expect(comparisonFor(266)).toBe("atoms");
});

test("brute force at a billion checks per second", () => {
  expect(describeDuration(bruteForceSeconds(20), "ru-RU", WORDS).text).toBe("меньше секунды");
  expect(describeDuration(bruteForceSeconds(40), "ru-RU", WORDS).text).toBe("18 минут");
  expect(describeDuration(bruteForceSeconds(64), "ru-RU", WORDS).text).toBe("585 лет");
  expect(describeDuration(bruteForceSeconds(65), "ru-RU", WORDS).text).toBe("1,2\u00a0тыс. лет");
  expect(describeDuration(bruteForceSeconds(80), "ru-RU", WORDS).text).toBe("38,3\u00a0млн лет");
  expect(describeDuration(bruteForceSeconds(65), "en-US", WORDS).text).toBe("1.2K years");
  expect(durationText(bruteForceSeconds(100), "ru-RU", WORDS)).toBe("10^3 × возраст Вселенной");
});

test("words agree with the number in every language", () => {
  expect(describeDuration(1, "ru-RU", WORDS).text).toBe("1 секунда");
  expect(describeDuration(3 * 3600, "ru-RU", WORDS).text).toBe("3 часа");
  expect(describeDuration(5 * 86_400, "ru-RU", WORDS).text).toBe("5 дней");
  expect(describeDuration(3 * 3600, "en-US", WORDS).text).toBe("3 hours");
  expect(describeDuration(60, "en-US", WORDS).text).toBe("1 minute");
});

test("the multiple of the age of the Universe fills the translation template", () => {
  const duration = describeDuration(bruteForceSeconds(90), "en-US", {
    instant: "",
    universe: "the age of the Universe × {times}",
  });

  expect(duration.before).toBe("the age of the Universe × ");
  expect(duration.text).toBe("3");
});
