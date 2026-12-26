//✉️: __test__ === test

//✉️: how can i write tests for util functions?

import { describe, expect, it } from "vitest";
import { sum } from "../utils/sum.js";
import { randomInt } from "../utils/randomInt.js";

//✉️: sum? because this is what we are writing the tests for.
//✉️: test === it
describe("sum", () => {
  it("adds 1 + 2 to equal 3", () => {
    expect(sum(1, 2)).toBe(3);
  });

  it("returns the sum of two numbers", () => {
    const a = randomInt(1, 100);
    const b = randomInt(1, 100);

    expect(sum(a, b)).toBe(a + b);
  });

  //✉️ the name of the test === "returns null when any argument is not a number"
  it("returns null when any argument is not a number", () => {
    //✉️: expect === want
    expect(sum(1, "1" as unknown as number)).toBeNull();
  });
});
