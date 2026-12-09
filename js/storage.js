(function (App) {
  "use strict";

  const KEY = "todo-items-lab3";

  const load = () => {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  };

  const save = (items) => {
    localStorage.setItem(KEY, JSON.stringify(items));
  };

  const clear = () => {
    localStorage.removeItem(KEY);
  };

  App.storage = { load, save, clear };
})(window.App = window.App || {});