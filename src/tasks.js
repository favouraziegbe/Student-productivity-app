import { state, calculateProgress } from "./progress.js";
import { saveData } from "./storage.js";

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

function updateTaskStats() {
  const completed = state.tasks.filter(task => task.completed).length;

  document.getElementById("totalTasks").textContent = state.tasks.length;
  document.getElementById("completedTasks").textContent = completed;
  document.getElementById("pendingTasks").textContent =
    state.tasks.length - completed;
}

export function renderTasks() {
  taskList.replaceChildren();

  if (state.tasks.length === 0) {
    const empty = document.createElement("li");
    empty.textContent = "No tasks yet. Add your first task!";
    taskList.appendChild(empty);
  }

  state.tasks.forEach(task => {
    const item = document.createElement("li");
    item.className = "task-item";

    if (task.completed) item.classList.add("completed");

    const name = document.createElement("span");
    name.textContent = task.text;

    const actions = document.createElement("div");
    actions.className = "task-actions";

    const completeButton = document.createElement("button");
    completeButton.type = "button";
    completeButton.textContent = task.completed ? "Undo" : "Complete";

    completeButton.addEventListener("click", () => {
      task.completed = !task.completed;
      saveData("studyspace_tasks", state.tasks);
      renderTasks();
      calculateProgress();
    });

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", () => {
      state.tasks = state.tasks.filter(item => item.id !== task.id);
      saveData("studyspace_tasks", state.tasks);
      renderTasks();
      calculateProgress();
    });

    actions.append(completeButton, deleteButton);
    item.append(name, actions);
    taskList.appendChild(item);
  });

  updateTaskStats();
}

taskForm.addEventListener("submit", event => {
  event.preventDefault();

  const text = taskInput.value.trim();
  if (!text) return;

  state.tasks.push({
    id: Date.now(),
    text,
    completed: false
  });

  saveData("studyspace_tasks", state.tasks);
  taskInput.value = "";

  renderTasks();
  calculateProgress();
});
renderTasks();
