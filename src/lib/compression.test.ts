import { it, expect } from "vitest";
import { dimensions, validate, fileSize, change } from "./compression";
it("fits either orientation without enlarging or collapsing an edge", () => {
  expect(dimensions(4000, 3000, 1200)).toEqual([1200, 900]);
  expect(dimensions(3000, 4000, 1200)).toEqual([900, 1200]);
  expect(dimensions(300, 400, 800)).toEqual([300, 400]);
  expect(dimensions(1, 8000, 800)).toEqual([1, 800]);
});
it("rejects invalid files before decoding", () => {
  expect(validate({ type: "image/png", size: 0 })).toBeTruthy();
  expect(validate({ type: "image/svg+xml", size: 200 })).toBeTruthy();
  expect(validate({ type: "image/jpeg", size: 25_000_001 })).toBeTruthy();
  expect(validate({ type: "image/webp", size: 25_000_000 })).toBeUndefined();
});
it("reports the direction of the size change", () => {
  expect(change(100, 50)).toBe("50.0% smaller");
  expect(change(100, 130)).toBe("30.0% larger");
  expect(change(5000, 5001)).toBe("<0.1% larger");
  expect(change(5, 5)).toBe("Same size");
  expect(fileSize(1200000)).toBe("1.20 MB");
});
