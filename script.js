
// Get DOM elements
const addtaskInput = document.querySelector("#task-input");
const addbtnELm = document.querySelector(".add-btn");
const taskListELm = document.querySelector("#task-list");

addbtnELm.addEventListener("click", addTask);

function addTask() {
  const taskText = addtaskInput.value.trim();

  if (taskText === "") {
    alert("Please enter a task");
    return;
  }

  const liElm = document.createElement("li");

  const checkBox = document.createElement("input");
  checkBox.type = "checkbox";
  checkBox.className = "check-box";

  const taskElm = document.createElement("span");
  taskElm.textContent = taskText;

  checkBox.addEventListener("change", () => {
    if (checkBox.checked) {
      taskElm.style.textDecoration = "line-through";
    } else {
      taskElm.style.textDecoration = "none";
    }
  });

  liElm.appendChild(checkBox);
  liElm.appendChild(taskElm);
  taskListELm.appendChild(liElm);

  addtaskInput.value = "";
}
