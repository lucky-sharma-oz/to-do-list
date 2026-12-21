
const form = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const taskCount = document.querySelector("#task-count");
const emptyMessage = document.querySelector("#empty-message");
const clearCompleted = document.querySelector("#clear-completed");
const taskList = document.querySelector("#task-list");

// 1. Update task count and empty message
const updateTaskCount = () => {
  const totalTask = taskList.children.length;
  const completedTask = taskList.querySelectorAll(".completed").length;
  const pendingTasks = totalTask - completedTask;

  taskCount.textContent = `${pendingTasks} ${pendingTasks === 1 ? "task" : "tasks"} left`;

  if (totalTask === 0) {
    emptyMessage.style.display = "block";
  } else {
    emptyMessage.style.display = "none";
  }
};

// 2. Save tasks in localStorage
const saveTask = () => {
  const tasks = [];

  const allTask = taskList.querySelectorAll(".task-item");

  allTask.forEach((task) => {
    const text = task.querySelector(".task-text").textContent;
    const completed = task.classList.contains("completed");

    tasks.push({ text, completed });
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
};

// 3. Create a task
const createTask = (task, completed = false) => {
  const li = document.createElement("li");
  li.classList.add("task-item");

  // Create task text
  const span = document.createElement("span");
  span.classList.add("task-text");
  span.textContent = task;

  // Create Delete button
  const button = document.createElement("button");
  button.type = "button";
  button.classList.add("delete-btn");
  button.textContent = "Delete";

  button.addEventListener("click", () => {
    li.remove();
    updateTaskCount();
    saveTask();
  });

  // Create checkbox
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.classList.add("task-check");
  checkbox.checked = completed;
  checkbox.setAttribute("aria-label", "Mark task as completed");

  if (completed) {
    li.classList.add("completed");
  }

  checkbox.addEventListener("change", () => {
    li.classList.toggle("completed", checkbox.checked);

    updateTaskCount();
    saveTask();
  });

  // Create Edit button
  const editButton = document.createElement("button");
  editButton.type = "button";
  editButton.classList.add("edit-btn");
  editButton.textContent = "Edit";

  editButton.addEventListener("click", () => {
    const newTask = prompt("Edit your task", span.textContent);

    if (newTask !== null && newTask.trim() !== "") {
      span.textContent = newTask.trim();
      saveTask();
    }
  });

  // Append all elements
  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(editButton);
  li.appendChild(button);

  taskList.appendChild(li);
};

// 4. Handle form submission
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const task = taskInput.value.trim();

  if (!task) {
    alert("Please enter a task");
    return;
  }

  createTask(task);

  taskInput.value = "";
  taskInput.focus();

  updateTaskCount();
  saveTask();
});

// 5. Clear completed tasks
clearCompleted.addEventListener("click", () => {
  const completedTask = taskList.querySelectorAll(".completed");

  completedTask.forEach((task) => {
    task.remove();
  });

  updateTaskCount();
  saveTask();
});

// 6. Load saved tasks
const loadTasks = () => {
  const savedTasks =
    JSON.parse(localStorage.getItem("tasks")) || [];

  savedTasks.forEach((task) => {
    createTask(task.text, task.completed);
  });

  updateTaskCount();
};

// Load tasks when the webpage opens
loadTasks();
