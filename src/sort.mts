/**
 * It is expected to return a negative value if the first
 * argument is less than the second argument, zero if
 * they're equal, and a positive value otherwise.
 */
type CompareFn<T> = (a: T, b: T) => number;

export function merge<T>(input: T[], compareFn: CompareFn<T>): T[] {
  // Base case - input is length < 2, return.
  if (input.length <= 1) return input;

  // Recursive case - split array into two and sort both sides.
  const middle = input.length / 2;
  const left = merge(input.slice(0, middle), compareFn);
  const right = merge(input.slice(middle), compareFn);

  const merged: T[] = [];
  let li = 0;
  let ri = 0;
  while (li < left.length && ri < right.length) {
    if (compareFn(left[li], right[ri]) < 0) {
      merged.push(left[li]);
      li++;
    } else {
      merged.push(right[ri]);
      ri++;
    }
  }

  // If left or right array runs out of elements, need to concatenate remainder here.
  // This is slower than the spread. But spread syntax may fail will large arrays.
  // There is a max number of function arguments allowed by javascript engine.
  return merged.concat(left.slice(li)).concat(right.slice(ri));
}

export function bubble<T>(input: T[], compareFn: CompareFn<T>): T[] {
  if (input.length <= 1) return input;

  const bubbled: T[] = [...input];
  let orderChangedOnLastIteration: boolean = false;
  let iterationCount = 0;

  // Requires so many iterations, exceeds call stack if bubble is called recursively.
  do {
    iterationCount++;
    orderChangedOnLastIteration = false;
    // Each iteration, arr[i - iterationCount] gets sorted into the
    // correct position, so we no longer need to worry about sorting it.
    for (let i = 0; i < bubbled.length - iterationCount; i++) {
      // We know input is at least two elements long, so ok.
      const [left, right] = bubbled.slice(i, i + 2);
      if (compareFn(left, right) > 0) {
        orderChangedOnLastIteration = true;
        const temp = left;
        bubbled[i] = right;
        bubbled[i + 1] = temp;
      }
    }
  } while (orderChangedOnLastIteration);

  return bubbled;
}

export function quick<T>(input: T[], compareFn: CompareFn<T>): T[] {
  if (input.length <= 1) return input;

  const pivot: T = input[Math.floor(input.length / 2)];

  const left = input.filter((v) => compareFn(v, pivot) < 0);
  const middle = input.filter((v) => compareFn(v, pivot) === 0);
  const right = input.filter((v) => compareFn(v, pivot) > 0);

  return [...quick(left, compareFn), ...middle, ...quick(right, compareFn)];
}
