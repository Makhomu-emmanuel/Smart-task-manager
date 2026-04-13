let input = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");
let list = document.getElementById("taskList");
let count = document.getElementById("count");
let clearAll = document.getElementById("clearAll");

// Load tasks
window.onload = function () {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach(task => addTaskToPage(task));
  updateCount();
};

addBtn.addEventListener("click", function () {
  let task = input.value.trim();

  if (task === "") {
    alert("Please enter a task");
    return;
  }

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  if (tasks.includes(task)) {
    alert("Task already exists");
    return;
  }

  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));

  addTaskToPage(task);
  input.value = "";

  updateCount();
});

function addTaskToPage(task) {
  let li = document.createElement("li");
  li.textContent = task;

  // mark done
  li.addEventListener("click", function () {
    li.classList.toggle("done");
  });

  // delete button
  let delBtn = document.createElement("button");
  delBtn.textContent = "Delete";

  delBtn.addEventListener("click", function (e) {
    e.stopPropagation();

    li.remove();
    removeTask(task);
    updateCount();
  });

  li.appendChild(delBtn);
  list.appendChild(li);
}

// remove from storage
function removeTask(task) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks = tasks.filter(t => t !== task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// clear all
clearAll.addEventListener("click", function () {
  localStorage.removeItem("tasks");
  list.innerHTML = "";
  updateCount();
});

// enter key support
input.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    addBtn.click();
  }
});

// update counter
function updateCount() {
  let tasks = document.querySelectorAll("li").length;
  count.textContent = "Tasks: " + tasks;
}