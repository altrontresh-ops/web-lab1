(function () {
  const check = (label, fn) => {
    try {
      console.log("[STRICT OFF]", label, "→", fn());
    } catch (error) {
      console.log("[STRICT OFF]", label, "→", `${error.name}: ${error.message}`);
    }
  };

  // 1. Присвоєння неоголошеній змінній (створить глобальну змінну)
  check("неоголошена змінна", () => {
    undeclaredVar = 10;
    return undeclaredVar;
  });

  // 2. Значення this у звичайній функції без об'єкта (поверне window)
  check("this у функції", function () {
    return String(this);
  });

  // 3. Запис у властивість замороженого об'єкта (тихо ігнорується)
  const frozen = Object.freeze({ port: 8080 });
  check("заморожений об'єкт", () => {
    frozen.port = 3000;
    return frozen.port;
  });

  // 4. Видалення неконфігурованої властивості (поверне false)
  check("delete Object.prototype", () => {
    return delete Object.prototype;
  });

  // 5. Ті самі конструкції без строгого режиму (працюють без помилок)
  check("інструкція with", () => new Function("with (Math) return PI;")());
  check("вісімковий літерал 010", () => new Function("return 010;")());
  check("однакові імена параметрів", () => new Function("a", "a", "return a;")(1, 2));
})();