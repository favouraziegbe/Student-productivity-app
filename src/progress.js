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

  // Update elements only when they exist on the current page.
  const updateText = (id, value) => {
    const element = document.getElementById(id);
    if (element) element.textContent = value;
  };

  const updateStyle = (id, property, value) => {
    const element = document.getElementById(id);
    if (element) element.style[property] = value;
  };

  updateText("taskContribution", display(taskRate * 100));
  updateText("studyContribution", display(studyRate * 100));
  updateText("goalContribution", display(goalRate * 100));

  updateStyle("taskBar", "width", display(taskRate * 100));
  updateStyle("studyBar", "width", display(studyRate * 100));
  updateStyle("goalBar", "width", display(goalRate * 100));

  updateStyle("waterFill", "height", display(totalScore));

  updateText("progressPercentage", display(totalScore));
  updateText("progressScore", display(totalScore));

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

  updateText("progressMessage", message);

  return totalScore;
}
