(function () {
  "use strict";

  // Custom find
  const customFind = (arr, fn) => {
    for (let i = 0; i < arr.length; i++) {
      if (fn(arr[i], i, arr)) {
        return arr[i];
      }
    }
    return undefined;
  };

  const users = [{ id: 1 }, { id: 2 }, { id: 3 }];

  console.assert(
    users.find((u) => u.id === 2) === customFind(users, (u) => u.id === 2),
    "find: знайдено елемент"
  );
  console.assert(
    customFind(users, (u) => u.id === 99) === undefined,
    "find: елемент відсутній (undefined)"
  );

  console.log("find.js: усі перевірки пройдено");
})();