(function (App) {
  "use strict";

  const debounce = (fn, delay) => {
    let timerId;
    return (...args) => {
      clearTimeout(timerId);
      timerId = setTimeout(() => fn(...args), delay);
    };
  };

  const bind = (initialItems) => {
    let items = [...initialItems];
    let filter = "all";
    let searchQuery = "";
    let sortBy = "default";
    let editingId = null;

    const form = document.forms.todo;
    const titleInput = form.elements.title;
    const errorEl = document.getElementById("form-error");
    const listEl = document.getElementById("todo-list");
    const searchInput = document.getElementById("todo-search");
    const filtersEl = document.getElementById("todo-filters");
    const sortSelect = document.getElementById("todo-sort");
    const clearBtn = document.getElementById("clear-storage");

    const getVisibleItems = () => {
      let result = items.filter((item) => {
        if (filter === "active" && item.done) return false;
        if (filter === "done" && !item.done) return false;
        if (searchQuery && !item.title.toLowerCase().includes(searchQuery)) return false;
        return true;
      });

      if (sortBy === "az") {
        result = [...result].sort((a, b) => a.title.localeCompare(b.title, "uk"));
      } else if (sortBy === "za") {
        result = [...result].sort((a, b) => b.title.localeCompare(a.title, "uk"));
      }

      return result.map((item) => ({ ...item }));
    };

    const sync = () => {
      App.storage.save(items);
      App.render.list(getVisibleItems(), items, editingId);
    };

    // Валідація та додавання нової справи
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const rawTitle = titleInput.value.trim();

      titleInput.setCustomValidity("");
      if (!titleInput.validity.valid || rawTitle.length < 3) {
        const msg = rawTitle.length === 0
          ? "Поле не може бути порожнім."
          : "Назва справи має містити щонайменше 3 символи.";
        titleInput.setCustomValidity(msg);
        errorEl.textContent = msg;
        titleInput.setAttribute("aria-invalid", "true");
        titleInput.focus();
        return;
      }

      errorEl.textContent = "";
      titleInput.removeAttribute("aria-invalid");

      const id = (window.crypto && crypto.randomUUID)
        ? crypto.randomUUID()
        : String(Date.now());

      items.unshift({ id, title: rawTitle, done: false });
      form.reset();
      sync();
    });

    // Делегування кліків на списку справ
    listEl.addEventListener("click", (event) => {
      const itemEl = event.target.closest(".todo-item");
      if (!itemEl || !listEl.contains(itemEl)) return;
      const id = itemEl.dataset.id;

      if (event.target.matches(".todo-item__remove")) {
        items = items.filter((item) => item.id !== id);
        if (editingId === id) editingId = null;
        sync();
        return;
      }

      if (event.target.matches(".todo-item__toggle")) {
        items = items.map((item) =>
          item.id === id ? { ...item, done: !item.done } : item
        );
        sync();
        return;
      }

      if (event.target.matches(".todo-item__edit")) {
        editingId = id;
        sync();
        const editField = listEl.querySelector(`.todo-item[data-id="${id}"] .todo-item__edit-input`);
        if (editField) editField.focus();
        return;
      }

      if (event.target.matches(".todo-item__save")) {
        const editField = itemEl.querySelector(".todo-item__edit-input");
        const updatedTitle = editField ? editField.value.trim() : "";
        if (updatedTitle.length >= 3) {
          items = items.map((item) =>
            item.id === id ? { ...item, title: updatedTitle } : item
          );
          editingId = null;
          sync();
        } else if (editField) {
          editField.focus();
        }
      }
    });

    // Пошук із затримкою debounce
    searchInput.addEventListener(
      "input",
      debounce((event) => {
        searchQuery = event.target.value.trim().toLowerCase();
        App.render.list(getVisibleItems(), items, editingId);
      }, 300)
    );

    // Перемикання фільтрів
    filtersEl.addEventListener("click", (event) => {
      const btn = event.target.closest(".btn--filter");
      if (!btn) return;
      filter = btn.dataset.filter;
      filtersEl.querySelectorAll(".btn--filter").forEach((b) => b.classList.remove("btn--active"));
      btn.classList.add("btn--active");
      App.render.list(getVisibleItems(), items, editingId);
    });

    // Сортування
    sortSelect.addEventListener("change", (event) => {
      sortBy = event.target.value;
      App.render.list(getVisibleItems(), items, editingId);
    });

    // Повне очищення сховища
    clearBtn.addEventListener("click", () => {
      items = [];
      editingId = null;
      App.storage.clear();
      App.render.list([], items, null);
    });

    App.render.list(getVisibleItems(), items, editingId);
  };

  App.events = { bind };
})(window.App = window.App || {});