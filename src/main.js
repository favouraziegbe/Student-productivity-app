// =====================================
// STUDYSPACE - MAIN JAVASCRIPT
// =====================================

// Save and retrieve information from localStorage
function saveData(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

function getData(key) {
  return JSON.parse(localStorage.getItem(key)) || [];
}


// =====================================
// 1. DATE AND DASHBOARD
// =====================================

const currentDate = document.getElementById("currentDate");

if (currentDate) {
  currentDate.textContent = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });
}


// =====================================
// 2. MOBILE NAVIGATION
// =====================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
