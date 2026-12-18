const form = document.querySelector("#task-form")
const taskInput = document.querySelector("#task-input")
const taskCount = document.querySelector("#task-count")
const emptyMessage = document.querySelector("#empty-message")
const clearCompleted = document.querySelector("#clear-completed")
const taskList = document.querySelector("#task-list")

form.addEventListener("submit", (e) => {
    e.preventDefault();
   const task = taskInput.value.trim();

   if(!task){
    console.log("Please enter a task")
    return;
   }

   const li = document.createElement("li")
   li.classList.add("task-item")
   const span = document.createElement("span")
   span.classList.add("task-text")
   span.textContent = task

   li.appendChild(span)
   taskList.appendChild(li)

   const button = document.createElement("button")
   button.classList.add("delete-btn")
   button.textContent = "Delete"
   li.appendChild(button)

   button.addEventListener("click", () => {
    li.remove()
   })
})

