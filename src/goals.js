import { state, calculateProgress } from "./progress.js";
import { saveData } from "./storage.js";

const goalForm = document.getElementById("goalForm");
const personalGoalInput = document.getElementById("personalGoalInput");
const goalList = document.getElementById("goalList");

export function renderGoals() {
  goalList.replaceChildren();

  if (state.personalGoals.length === 0) {
    const empty = document.createElement("li");
    empty.textContent = "What is one thing you want to achieve?";
    goalList.appendChild(empty);
  }

  state.personalGoals.forEach(goal => {
    const item = document.createElement("li");
    item.className = "task-item";

    if (goal.completed) item.classList.add("completed");

    const name = document.createElement("span");
    name.textContent = goal.text;

    const actions = document.createElement("div");
    actions.className = "task-actions";

    const completeButton = document.createElement("button");
    completeButton.type = "button";
    completeButton.textContent = goal.completed
      ? "Achieved ✓"
      : "Mark achieved";

    completeButton.addEventListener("click", () => {
      goal.completed = !goal.completed;
      saveData("studyspace_goals", state.personalGoals);
      renderGoals();
      calculateProgress();
    });

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", () => {
      state.personalGoals = state.personalGoals.filter(
        item => item.id !== goal.id
      );

      saveData("studyspace_goals", state.personalGoals);
      renderGoals();
      calculateProgress();
    });

    actions.append(completeButton, deleteButton);
    item.append(name, actions);
    goalList.appendChild(item);
  });
}

goalForm.addEventListener("submit", event => {
  event.preventDefault();

  const text = personalGoalInput.value.trim();
  if (!text) return;

  state.personalGoals.push({
    id: Date.now(),
    text,
    completed: false
  });

  saveData("studyspace_goals", state.personalGoals);
  personalGoalInput.value = "";

  renderGoals();
  calculateProgress();
});
renderGoals();
