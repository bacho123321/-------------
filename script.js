function addTask() {
  let input = document.getElementById("task");
  let text = input.value;

  let taskList = document.getElementById("taskList");

  let box = document.createElement("div");
  box.className = "task-box";

  let p = document.createElement("p");
  p.textContent = text;

  box.appendChild(p);
  taskList.appendChild(box);

  input.value = "";
}

function deleteAll() {
  let taskList = document.getElementById("taskList");
  taskList.innerHTML = "";
}