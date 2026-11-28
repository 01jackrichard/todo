(() => {
  const STORAGE_KEY = "todo_app_tasks_v1";

  const todoForm = document.getElementById("todo-form");
  const todoInput = document.getElementById("todo-input");
  const todoList = document.getElementById("todo-list");
  const taskCount = document.getElementById("task-count");
  const emptyState = document.getElementById("empty-state");
  const clearCompletedBtn = document.getElementById("clear-completed-btn");
  const filterBtns = document.querySelectorAll(".filter-btn");

  let tasks = loadTasks();
  let currentFilter = "all";

  function loadTasks() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveTasks() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // Ignore storage quota or privacy mode errors
    }
  }

  function createId() {
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
      return crypto.randomUUID();
    }
    return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  }

  function getFilteredTasks() {
    if (currentFilter === "active") {
      return tasks.filter((task) => !task.completed);
    }
    if (currentFilter === "completed") {
      return tasks.filter((task) => task.completed);
    }
    return tasks;
  }

  function createTaskElement(task) {
    const li = document.createElement("li");
    li.className = "todo-item";
    li.dataset.id = task.id;
    if (task.completed) {
      li.classList.add("completed");
    }

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "todo-checkbox";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", `Mark "${task.text}" as ${task.completed ? "incomplete" : "complete"}`);

    const span = document.createElement("span");
    span.className = "todo-text";
    span.textContent = task.text;

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "Delete";
    deleteBtn.setAttribute("aria-label", `Delete "${task.text}"`);

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);

    return li;
  }

  function render() {
    const visibleTasks = getFilteredTasks();
    todoList.textContent = "";

    const fragment = document.createDocumentFragment();
    for (const task of visibleTasks) {
      fragment.appendChild(createTaskElement(task));
    }
    todoList.appendChild(fragment);

    const activeCount = tasks.filter((t) => !t.completed).length;
    const completedCount = tasks.length - activeCount;

    taskCount.textContent = `${activeCount} ${activeCount === 1 ? "item" : "items"} left`;
    clearCompletedBtn.hidden = completedCount === 0;

    if (visibleTasks.length === 0) {
      emptyState.hidden = false;
      if (tasks.length === 0) {
        emptyState.textContent = "No tasks yet. Add one above!";
      } else if (currentFilter === "active") {
        emptyState.textContent = "No active tasks.";
      } else {
        emptyState.textContent = "No completed tasks.";
      }
    } else {
      emptyState.hidden = true;
    }
  }

  function addTask(text) {
    const trimmed = text.trim();
    if (!trimmed) return;

    tasks.unshift({
      id: createId(),
      text: trimmed,
      completed: false,
      createdAt: Date.now(),
    });

    saveTasks();
    render();
  }

  function toggleTask(id) {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;

    task.completed = !task.completed;
    saveTasks();
    render();
  }

  function deleteTask(id) {
    tasks = tasks.filter((t) => t.id !== id);
    saveTasks();
    render();
  }

  function clearCompleted() {
    tasks = tasks.filter((t) => !t.completed);
    saveTasks();
    render();
  }

  todoForm.addEventListener("submit", (event) => {
    event.preventDefault();
    addTask(todoInput.value);
    todoInput.value = "";
    todoInput.focus();
  });

  todoList.addEventListener("click", (event) => {
    const item = event.target.closest(".todo-item");
    if (!item) return;
    const { id } = item.dataset;

    if (event.target.classList.contains("delete-btn")) {
      deleteTask(id);
    } else if (event.target.classList.contains("todo-text")) {
      toggleTask(id);
    }
  });

  todoList.addEventListener("change", (event) => {
    if (!event.target.classList.contains("todo-checkbox")) return;
    const item = event.target.closest(".todo-item");
    if (!item) return;
    toggleTask(item.dataset.id);
  });

  clearCompletedBtn.addEventListener("click", clearCompleted);

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentFilter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-pressed", String(isActive));
      });
      render();
    });
  });

  render();
})();
