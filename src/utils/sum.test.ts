//✉️: how can i write tests for util functions?

import { describe, expect, it, test } from "vitest";
import { sum } from "./sum.js";
import { randomInt } from "./randomInt.js";

//✉️: sum? because this is what we are writing the tests for.
//✉️: describe === it
describe("sum", () => {
  test("adds 1 + 2 to equal 3", () => {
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

//✉️:
//Here are 10 templates for test names, each with an example from your sum and randomInt functions.
//returns X when Y: "returns null when any argument is not a number"
// should X when Y: "should return the minimum when Math.random returns 0"
// given Y, returns X (Given/When/Then style): "given two negative numbers, returns their sum"
// X when Y (no verb prefix, common in describe/it nesting): "returns an integer within the range"
// throws X when Y: "throws an error when min is greater than max"
// handles X (for edge cases): "handles zero as an argument"
// does not X when Y (negative cases): "does not return a float"
// can X (for capabilities): "can include both min and max in the result"
// X for Y (short, for parameterized tests): "returns null for non-numeric input"
// when Y, X (nested with describe("when ...")):
