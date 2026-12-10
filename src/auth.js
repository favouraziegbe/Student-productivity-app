// STUDYSPACE AUTHENTICATION

const USERS_KEY = "studyspace_users";
const SESSION_KEY = "studyspace_current_user";

function getUsers() {
  return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
}

function getCurrentUser() {
  return JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
}

// REGISTER
const registerForm = document.getElementById("registerForm");

if (registerForm) {
  registerForm.addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim().toLowerCase();
    const password = document.getElementById("registerPassword").value;

    const users = getUsers();

    if (users.some(user => user.email === email)) {
      alert("An account with this email already exists.");
      return;
    }

    const user = { name, email, password };

    users.push(user);

    localStorage.setItem(USERS_KEY, JSON.stringify(users));

    alert("Account created successfully!");

    window.location.href = "login.html";
  });
}

// LOGIN
const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", event => {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;

    const user = getUsers().find(
      user => user.email === email && user.password === password
    );

    if (!user) {
      alert("Incorrect email or password.");
      return;
    }

    localStorage.setItem(SESSION_KEY, JSON.stringify({
      name: user.name,
      email: user.email
    }));

    window.location.href = "dashboard.html";
  });
}

// DISPLAY USER NAME
const welcomeName = document.getElementById("welcomeName");
const currentUser = getCurrentUser();

if (welcomeName && currentUser) {
  welcomeName.textContent = currentUser.name;
}

// LOGOUT
const logoutButton = document.getElementById("logoutButton");

if (logoutButton) {
  logoutButton.addEventListener("click", () => {
    localStorage.removeItem(SESSION_KEY);
    window.location.href = "login.html";
  });
}

// PROTECT DASHBOARD PAGES
const protectedPages = [
  "dashboard.html",
  "planner.html",
  "tasks.html",
  "goals.html",
  "progress.html",
  "assistant.html",
  "reminders.html",
  "settings.html"
];

const currentPage = window.location.pathname.split("/").pop();

if (protectedPages.includes(currentPage) && !currentUser) {
  window.location.href = "login.html";
    }
