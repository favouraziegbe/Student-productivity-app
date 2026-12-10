import { saveData, getData } from "./storage.js";

export const state = {
  tasks: getData("studyspace_tasks"),
  studySessions: getData("studyspace_sessions"),
  personalGoals: getData("studyspace_goals")
};

export function calculateProgress() {
  const { tasks, studySessions, personalGoals } = state;

  const taskRate = tasks.length
    ? tasks.filter(task => task.completed).length / tasks.length
    : 0;

  const studyRate = studySessions.length
    ? studySessions.filter(session => session.completed).length / studySessions.length
    : 0;

  const goalRate = personalGoals.length
    ? personalGoals.filter(goal => goal.completed).length / personalGoals.length
    : 0;

  const taskScore = taskRate * 40;
  const studyScore = studyRate * 40;
  const goalScore = goalRate * 20;

  const totalScore = Math.round(taskScore + studyScore + goalScore);

  const display = value => `${Math.round(value)}%`;

  document.getElementById("taskContribution").textContent = display(taskRate * 100);
  document.getElementById("studyContribution").textContent = display(studyRate * 100);
  document.getElementById("goalContribution").textContent = display(goalRate * 100);

  document.getElementById("taskBar").style.width = display(taskRate * 100);
  document.getElementById("studyBar").style.width = display(studyRate * 100);
  document.getElementById("goalBar").style.width = display(goalRate * 100);

  document.getElementById("waterFill").style.height = display(totalScore);

  document.getElementById("progressPercentage").textContent = display(totalScore);
  document.getElementById("progressScore").textContent = display(totalScore);

  const messages = [
    "Your journey starts here.",
    "Look at you! You're getting started.",
    "You're making progress. Keep going!",
    "You're growing beautifully!",
    "You're almost there. Keep pushing!",
    "Amazing! Your bottle is full! 🏆"
  ];

  const message = totalScore === 0 ? messages[0]
    : totalScore < 25 ? messages[1]
    : totalScore < 50 ? messages[2]
    : totalScore < 75 ? messages[3]
    : totalScore < 100 ? messages[4]
    : messages[5];

  document.getElementById("progressMessage").textContent = message;
}
