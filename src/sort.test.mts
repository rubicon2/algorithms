import { describe, expect, it } from "vitest";
import * as sort from "./sort.mjs";

describe("merge", () => {
  it("given an array of numbers, sorts from lowest to highest in value", () => {
    const input = [9, 0, 3, 2, -12, 7, 4, 1, -1, -19];
    const expectedOutput = input.toSorted((a, b) => a - b);
    expect(sort.merge(input, (a, b) => a - b)).toStrictEqual(expectedOutput);
  });

  it("given a CompareFn, can sort any arbitrary type or object", () => {
    interface MyObj {
      nested: {
        createdAt: Date;
      };
    }

    const createMyObj = (date: Date) => ({ nested: { createdAt: date } });

    const inputLength = 1000;
    const input: MyObj[] = [];
    for (let i = 0; i < inputLength; i++) {
      input.push(createMyObj(new Date(Date.now() * Math.random())));
    }

    const sortFn = (a: MyObj, b: MyObj) =>
      a.nested.createdAt.getTime() - b.nested.createdAt.getTime();

    const expectedOutput = input.toSorted(sortFn);

    expect(sort.merge(input, sortFn)).toStrictEqual(expectedOutput);
  });
});
