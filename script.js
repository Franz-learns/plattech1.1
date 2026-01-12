function addTask() {
  let taskInput = document.getElementById("taskInput");
  let taskText = taskInput.value;

  if (taskText === "") {
    alert("Please enter a task");
    return;
  }

  let li = document.createElement("li");

  // Checkbox
  let checkbox = document.createElement("input");
  checkbox.type = "checkbox";

  // Task text
  let span = document.createElement("span");
  span.textContent = taskText;

  // Edit button
  let editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.className = "task-btn edit-btn";

  // Delete button
  let deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.className = "task-btn delete-btn";

  // Mark completed
  checkbox.addEventListener("change", function () {
    li.classList.toggle("completed");
  });

  // Edit task
  editBtn.addEventListener("click", function () {
    let newTask = prompt("Edit task:", span.textContent);
    if (newTask !== null && newTask !== "") {
      span.textContent = newTask;
    }
  });

  // Delete with confirmation
  deleteBtn.addEventListener("click", function () {
    if (confirm("Are you sure you want to delete this task?")) {
      li.remove();
    }
  });

  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(editBtn);
  li.appendChild(deleteBtn);

  document.getElementById("taskList").appendChild(li);
  taskInput.value = "";
}

// Button click
document.getElementById("addBtn").addEventListener("click", addTask);

// Enter key support (keyboard accessibility)
document.getElementById("taskInput").addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    addTask();
  }
});

// Clear all tasks
document.getElementById("clearAllBtn").addEventListener("click", function () {
  if (confirm("Clear all tasks?")) {
    document.getElementById("taskList").innerHTML = "";
  }
});
