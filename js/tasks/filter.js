(function () {
  "use strict";

  // Custom filter
  const customFilter = (arr, fn) => {
    const result = [];
    for (let i = 0; i < arr.length; i++) {
      if (fn(arr[i], i, arr)) {
        result.push(arr[i]);
      }
    }
    return result;
  };

  const nums = [1, 2, 3, 4, 5];
  const isEven = (n) => n % 2 === 0;

  console.assert(
    JSON.stringify(nums.filter(isEven)) === JSON.stringify(customFilter(nums, isEven)),
    "filter: збіг зі вбудованим методом"
  );
  console.assert(
    JSON.stringify(customFilter(nums, (n) => n > 10)) === "[]",
    "filter: жоден елемент не підходить"
  );
  console.assert(
    JSON.stringify(customFilter(nums, (n) => n > 0)) === JSON.stringify(nums),
    "filter: підходять усі"
  );
  console.assert(
    JSON.stringify(nums) === JSON.stringify([1, 2, 3, 4, 5]),
    "filter: вхідний масив не змінився"
  );

  console.log("filter.js: усі перевірки пройдено");
})();