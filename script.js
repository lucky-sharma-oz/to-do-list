const form = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const taskCount = document.querySelector("#task-count");
const emptyMessage = document.querySelector("#empty-message");
const clearCompleted = document.querySelector("#clear-completed");
const taskList = document.querySelector("#task-list");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const task = taskInput.value.trim();

  if (!task) {
    console.log("Please enter a task");
    return;
  }

  const li = document.createElement("li");
  li.classList.add("task-item");
  const span = document.createElement("span");
  span.classList.add("task-text");
  span.textContent = task;

  const button = document.createElement("button");
  button.classList.add("delete-btn");
  button.textContent = "Delete";

  button.addEventListener("click", () => {
    li.remove();

    const taskLength = taskList.children.length;
    if (taskLength === 0) {
      emptyMessage.style.display = "block";
    }
  });

  taskInput.value = "";
  emptyMessage.style.display = "none";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.classList.add("task-check");

  checkbox.addEventListener("change", () => {
    li.classList.toggle("completed");
  });

  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(button);
  taskList.appendChild(li);
});
