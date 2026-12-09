(function () {
  "use strict";

  // Custom reduce
  function customReduce(arr, fn, initialValue) {
    const hasInitial = arguments.length >= 3;
    if (arr.length === 0 && !hasInitial) {
      throw new TypeError("Reduce of empty array with no initial value");
    }

    let acc = hasInitial ? initialValue : arr[0];
    let startIndex = hasInitial ? 0 : 1;

    for (let i = startIndex; i < arr.length; i++) {
      acc = fn(acc, arr[i], i, arr);
    }
    return acc;
  }

  const nums = [1, 2, 3, 4];
  const sum = (acc, val) => acc + val;

  console.assert(
    nums.reduce(sum, 10) === customReduce(nums, sum, 10),
    "reduce: з початковим значенням"
  );
  console.assert(
    nums.reduce(sum) === customReduce(nums, sum),
    "reduce: без початкового значення"
  );
  console.assert(
    [].reduce(sum, 5) === customReduce([], sum, 5),
    "reduce: порожній масив із початковим значенням"
  );
  console.assert(
    JSON.stringify(nums) === JSON.stringify([1, 2, 3, 4]),
    "reduce: вхідний масив не змінився"
  );

  console.log("reduce.js: усі перевірки пройдено");
})();