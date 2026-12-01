import { describe, expect, it } from "vitest";
import * as sort from "./sort.mjs";

const sortAsc = (a: number, b: number) => a - b;

const GENERATED_INPUT_LENGTH = 10000;

/**
 * Stuff for testing CompareFn and deeply nested values.
 * Creating input array here so the time taken to do
 * that does not factor into the test time, and we can
 * more accurately assess the algorithm performance.
 */

interface MyObj {
  nested: {
    createdAt: Date;
  };
}

const createMyObj = (date: Date) => ({ nested: { createdAt: date } });

const arbitraryObjInput: MyObj[] = [];
for (let i = 0; i < GENERATED_INPUT_LENGTH; i++) {
  arbitraryObjInput.push(createMyObj(new Date(Date.now() * Math.random())));
}

const arbitraryObjSortFn = (a: MyObj, b: MyObj) =>
  a.nested.createdAt.getTime() - b.nested.createdAt.getTime();

const expectedArbitraryObjOutput =
  arbitraryObjInput.toSorted(arbitraryObjSortFn);

const largeAscNumbersArray: number[] = [];
for (let i = 0; i < GENERATED_INPUT_LENGTH; i++) {
  largeAscNumbersArray[i] = i;
}

const largeDescNumbersArray: number[] = largeAscNumbersArray.toReversed();

const largeRandomizedNumbersArray: number[] = [];
for (let i = 0; i < GENERATED_INPUT_LENGTH; i++) {
  // Get a range of whole numbers from -20 to 20.
  largeRandomizedNumbersArray.push(Math.floor(Math.random() * 40 - 20));
}
const largeAscRandomizedNumbersArray: number[] =
  largeRandomizedNumbersArray.toSorted(sortAsc);

const largeDuplicatedValuesArray: number[] = [];
for (let i = 0; i < GENERATED_INPUT_LENGTH; i++) {
  // So the array values will be either 0 or 1.
  largeDuplicatedValuesArray.push(Math.floor(Math.random()));
}

const largeAscDuplicatedValuesArray: number[] =
  largeDuplicatedValuesArray.sort(sortAsc);

describe.each([
  {
    testType: "bubble",
    sortFn: sort.bubble,
  },
  {
    testType: "insertion",
    sortFn: sort.insertion,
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
    const input: number[] = [9, 0, 3, 2, -12, 7, 4, 1, -1, -19, 27];
    const expectedOutput = input.toSorted(sortAsc);
    expect(sortFn(input, sortAsc)).toStrictEqual(expectedOutput);
  });

  it("given a CompareFn, can sort any arbitrary type or object", () => {
    expect(sortFn(arbitraryObjInput, arbitraryObjSortFn)).toStrictEqual(
      expectedArbitraryObjOutput,
    );
  });

  it("best case performance", () => {
    expect(sortFn(largeAscNumbersArray, sortAsc)).toStrictEqual(
      largeAscNumbersArray,
    );
  });

  it("worst case performance", () => {
    expect(sortFn(largeDescNumbersArray, sortAsc)).toStrictEqual(
      largeAscNumbersArray,
    );
  });

  it("randomized case performance", () => {
    expect(sortFn(largeRandomizedNumbersArray, sortAsc)).toStrictEqual(
      largeAscRandomizedNumbersArray,
    );
  });

  it("duplicated case performance", () => {
    expect(sortFn(largeDuplicatedValuesArray, sortAsc)).toStrictEqual(
      largeAscDuplicatedValuesArray,
    );
  });
});
