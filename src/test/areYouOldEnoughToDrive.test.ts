import { describe, expect, it } from "vitest";
import { areYouOldEnoughToDrive } from "../utils/areYouOldEnoughToDrive";
import { randomInt } from "../utils/randomInt";

describe("areYouOldEnoughToDrive", () => {
  it("return true when age >= 18", () => {
    const age = randomInt(18, 100);
    expect(areYouOldEnoughToDrive(age)).toBe(true);
  });
  it("return false when age < 18", () => {
    const age = randomInt(1, 17);
    expect(areYouOldEnoughToDrive(age)).not.toBe(true);
  });

  it("return null when age Not number", () => {
    expect(areYouOldEnoughToDrive("sssss" as unknown as number)).toBe(null);
  });
});
