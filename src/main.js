// ========================================
// STUDYSPACE - COMPLETE APPLICATION
// ========================================


// STORAGE

function saveData(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

function getData(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch {
    return [];
  }
}


// DATE

const currentDate = document.getElementById("currentDate");

if (currentDate) {
  currentDate.textContent = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });
}


// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});


// ========================================
// DATA
// ========================================

let tasks = getData("studyspace_tasks");
let studySessions = getData("studyspace_sessions");
let personalGoals = getData("studyspace_goals");


// ========================================
// PROGRESS BOTTLE
// ========================================

const waterFill = document.getElementById("waterFill");
const bottle = document.getElementById("bottle");
const progressPercentage = document.getElementById("progressPercentage");
const progressScore = document.getElementById("progressScore");
const progressMessage = document.getElementById("progressMessage");

function calculateProgress() {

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

  document.getElementById("taskBar").style.width = `${taskRate * 100}%`;
  document.getElementById("studyBar").style.width = `${studyRate * 100}%`;
  document.getElementById("goalBar").style.width =
