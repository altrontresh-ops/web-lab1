(function (App) {
  "use strict";

  const listEl = document.getElementById("todo-list");
  const statsEl = document.getElementById("todo-stats");

  const updateStats = (allItems) => {
    const total = allItems.length;
    const done = allItems.filter((item) => item.done).length;
    const left = total - done;
    statsEl.textContent = `Усього: ${total} | Виконано: ${done} | Залишилось: ${left}`;
  };

  const createItemNode = (item, isEditing) => {
    const li = document.createElement("li");
    li.className = item.done ? "todo-item todo-item--done" : "todo-item";
    li.dataset.id = item.id;

    const left = document.createElement("div");
    left.className = "todo-item__left";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "todo-item__toggle";
    checkbox.checked = item.done;
    checkbox.setAttribute("aria-label", "Позначити виконаним");

    left.append(checkbox);

    if (isEditing) {
      const input = document.createElement("input");
      input.type = "text";
      input.className = "todo-item__edit-input";
      input.value = item.title;
      left.append(input);
    } else {
      const span = document.createElement("span");
      span.className = "todo-item__text";
      span.textContent = item.title;
      left.append(span);
    }

    const actions = document.createElement("div");
    actions.className = "todo-item__actions";

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = isEditing
      ? "btn btn--primary btn--small todo-item__save"
      : "btn btn--small todo-item__edit";
    editBtn.textContent = isEditing ? "Зберегти" : "Змінити";

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "btn btn--danger btn--small todo-item__remove";
    removeBtn.textContent = "Видалити";

    actions.append(editBtn, removeBtn);
    li.append(left, actions);
    return li;
  };

  const renderList = (visibleItems, allItems, editingId = null) => {
    updateStats(allItems);
    listEl.replaceChildren();

    if (visibleItems.length === 0) {
      const empty = document.createElement("li");
      empty.className = "todo-list__empty";
      empty.textContent = "Список порожній або нічого не знайдено.";
      listEl.append(empty);
      return;
    }

    const fragment = document.createDocumentFragment();
    visibleItems.forEach((item) => {
      fragment.append(createItemNode(item, item.id === editingId));
    });
    listEl.append(fragment);
  };

  App.render = { list: renderList };
})(window.App = window.App || {});