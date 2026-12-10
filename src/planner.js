import { state, calculateProgress } from "./progress.js";
import { saveData } from "./storage.js";

const studyForm = document.getElementById("studyForm");
const subjectInput = document.getElementById("subjectInput");
const studyDate = document.getElementById("studyDate");
const studyTime = document.getElementById("studyTime");
const studyList = document.getElementById("studyList");

export function renderStudySessions() {
  studyList.replaceChildren();

  if (state.studySessions.length === 0) {
    const empty = document.createElement("li");
    empty.textContent = "Your study schedule will appear here.";
    studyList.appendChild(empty);
  }

  state.studySessions.forEach(session => {
    const item = document.createElement("li");
    item.className = "task-item";

    if (session.completed) item.classList.add("completed");

    const details = document.createElement("span");
    details.textContent =
      `${session.subject} — ${session.date} at ${session.time}`;

    const actions = document.createElement("div");
    actions.className = "task-actions";

    const completeButton = document.createElement("button");
    completeButton.type = "button";
    completeButton.textContent = session.completed
      ? "Undo"
      : "Mark studied";

    completeButton.addEventListener("click", () => {
      session.completed = !session.completed;
      saveData("studyspace_sessions", state.studySessions);
      renderStudySessions();
      calculateProgress();
    });

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", () => {
      state.studySessions = state.studySessions.filter(
        item => item.id !== session.id
      );

      saveData("studyspace_sessions", state.studySessions);
      renderStudySessions();
      calculateProgress();
    });

    actions.append(completeButton, deleteButton);
    item.append(details, actions);
    studyList.appendChild(item);
  });
}

studyForm.addEventListener("submit", event => {
  event.preventDefault();

  const subject = subjectInput.value.trim();

  if (!subject || !studyDate.value || !studyTime.value) return;

  state.studySessions.push({
    id: Date.now(),
    subject,
    date: studyDate.value,
    time: studyTime.value,
    completed: false
  });

  saveData("studyspace_sessions", state.studySessions);
  studyForm.reset();

  renderStudySessions();
  calculateProgress();
});
renderStudySessions();
