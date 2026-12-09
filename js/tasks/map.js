(function () {
  "use strict";

  // Custom map
  const customMap = (arr, fn) => {
    const result = [];
    for (let i = 0; i < arr.length; i++) {
      result.push(fn(arr[i], i, arr));
    }
    return result;
  };

  const nums = [10, 20, 30];
  const fn = (val, idx) => val + idx;

  console.assert(
    JSON.stringify(nums.map(fn)) === JSON.stringify(customMap(nums, fn)),
    "map: збіг зі вбудованим методом та передавання індексу"
  );
  console.assert(
    JSON.stringify([].map(fn)) === JSON.stringify(customMap([], fn)),
    "map: порожній масив"
  );
  console.assert(
    JSON.stringify(nums) === JSON.stringify([10, 20, 30]),
    "map: вхідний масив не змінився"
  );

  console.log("map.js: усі перевірки пройдено");
})();