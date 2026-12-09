(function () {
  "use strict";

  // Custom deepClone
  const deepClone = (value, seen = new WeakMap()) => {
    if (value === null || typeof value !== "object") {
      return value;
    }
    if (seen.has(value)) {
      return seen.get(value);
    }
    if (value instanceof Date) {
      return new Date(value.getTime());
    }
    if (value instanceof Map) {
      const mapClone = new Map();
      seen.set(value, mapClone);
      value.forEach((v, k) => {
        mapClone.set(deepClone(k, seen), deepClone(v, seen));
      });
      return mapClone;
    }
    if (Array.isArray(value)) {
      const arrClone = [];
      seen.set(value, arrClone);
      for (let i = 0; i < value.length; i++) {
        arrClone[i] = deepClone(value[i], seen);
      }
      return arrClone;
    }

    const objClone = {};
    seen.set(value, objClone);
    for (const key of Object.keys(value)) {
      objClone[key] = deepClone(value[key], seen);
    }
    return objClone;
  };

  const source = {
    title: "Test",
    undefProp: undefined,
    created: new Date("2026-01-01T00:00:00Z"),
    tags: new Map([["a", { score: 10 }]]),
    nested: { items: [1, 2] },
  };
  source.self = source; // циклічне посилання

  const clone = deepClone(source);

  console.assert(clone !== source, "deepClone: різні посилання на корінь");
  console.assert(clone.nested !== source.nested, "deepClone: різні посилання на вкладений об'єкт");
  console.assert(clone.created instanceof Date && clone.created !== source.created, "deepClone: копія Date");
  console.assert(clone.tags instanceof Map && clone.tags.get("a") !== source.tags.get("a"), "deepClone: копія Map");
  console.assert("undefProp" in clone && clone.undefProp === undefined, "deepClone: збережено undefined");
  console.assert(clone.self === clone, "deepClone: коректне циклічне посилання");

  clone.nested.items.push(99);
  console.assert(source.nested.items.length === 2, "deepClone: зміна копії не впливає на оригінал");

  console.log("deepClone.js: усі перевірки пройдено");
})();