(function () {
  "use strict";

  const check = (label, fn) => {
    try {
      console.log("[STRICT ON]", label, "→", fn());
    } catch (error) {
      console.log("[STRICT ON]", label, "→", `${error.name}: ${error.message}`);
    }
  };

  // 1. Присвоєння неоголошеній змінній
  check("неоголошена змінна", () => {
    undeclaredVar = 10;
    return undeclaredVar;
  });

  // 2. Значення this у звичайній функції без об'єкта
  check("this у функції", function () {
    return String(this);
  });

  // 3. Запис у властивість замороженого об'єкта
  const frozen = Object.freeze({ port: 8080 });
  check("заморожений об'єкт", () => {
    frozen.port = 3000;
    return frozen.port;
  });

  // 4. Видалення неконфігурованої властивості
  check("delete Object.prototype", () => {
    return delete Object.prototype;
  });

  // 5. Помилки розбору (синтаксичні, перевіряємо через new Function)
  check("інструкція with", () => new Function('"use strict"; with (Math) return PI;')());
  check("вісімковий літерал 010", () => new Function('"use strict"; return 010;')());
  check("однакові імена параметрів", () => new Function("a", "a", '"use strict"; return a;')(1, 2));
})();