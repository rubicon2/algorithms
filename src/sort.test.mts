import { describe, expect, it } from "vitest";
import * as sort from "./sort.mjs";

const numbersArray: number[] = [9, 0, 3, 2, -12, 7, 4, 1, -1, -19];

/**
 * Stuff for testing CompareFn
 * and deeply nested values.
 */

interface MyObj {
  nested: {
    createdAt: Date;
  };
}

const createMyObj = (date: Date) => ({ nested: { createdAt: date } });

const inputLength = 10000;
const arbitraryObjInput: MyObj[] = [];
for (let i = 0; i < inputLength; i++) {
  arbitraryObjInput.push(createMyObj(new Date(Date.now() * Math.random())));
}

const arbitraryObjSortFn = (a: MyObj, b: MyObj) =>
  a.nested.createdAt.getTime() - b.nested.createdAt.getTime();

const expectedArbitraryObjOutput =
  arbitraryObjInput.toSorted(arbitraryObjSortFn);

describe.each([
  {
    testType: "bubble",
    sortFn: sort.bubble,
  },
  {
    testType: "merge",
    sortFn: sort.merge,
  },
  {
    testType: "quick",
    sortFn: sort.quick,
  },
])("$testType", ({ sortFn }) => {
  it("given an array of numbers, sorts from lowest to highest in value", () => {
    const expectedOutput = numbersArray.toSorted((a, b) => a - b);
    expect(sortFn(numbersArray, (a, b) => a - b)).toStrictEqual(expectedOutput);
  });

  it("given a CompareFn, can sort any arbitrary type or object", () => {
    expect(sortFn(arbitraryObjInput, arbitraryObjSortFn)).toStrictEqual(
      expectedArbitraryObjOutput,
    );
  });
});
