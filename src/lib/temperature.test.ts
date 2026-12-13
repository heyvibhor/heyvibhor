import { expect, it } from "vitest";
import { probabilities } from "./temperature";

it("keeps the total at one and increases the leading probability when cooling", () => {
  const scores = [1000, 999, 998];
  const cold = probabilities(scores, 0.1);
  expect(cold.reduce((a, b) => a + b)).toBeCloseTo(1);
  expect(cold[0]).toBeGreaterThan(probabilities(scores, 2)[0]);
});
