(function () {
  "use strict";

  // Custom flat
  const customFlat = (arr, depth = 1) => {
    const result = [];
    for (let i = 0; i < arr.length; i++) {
      if (Array.isArray(arr[i]) && depth > 0) {
        result.push(...customFlat(arr[i], depth - 1));
      } else {
        result.push(arr[i]);
      }
    }
    return result;
  };

  const nested = [1, [2, [3, [4]]]];

  console.assert(
    JSON.stringify(nested.flat(1)) === JSON.stringify(customFlat(nested, 1)),
    "flat: глибина 1"
  );
  console.assert(
    JSON.stringify(nested.flat(2)) === JSON.stringify(customFlat(nested, 2)),
    "flat: глибина 2"
  );
  console.assert(
    JSON.stringify(nested.flat(Infinity)) === JSON.stringify(customFlat(nested, Infinity)),
    "flat: глибина Infinity"
  );
  console.assert(
    JSON.stringify(nested) === JSON.stringify([1, [2, [3, [4]]]]),
    "flat: вихідний масив не змінився"
  );

  console.log("flat.js: усі перевірки пройдено");
})();