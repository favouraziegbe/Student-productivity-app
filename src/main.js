import { calculateProgress } from "./progress.js";
import { renderTasks } from "./tasks.js";
import { renderGoals } from "./goals.js";
import { renderStudySessions } from "./planner.js";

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

// AI STUDY ASSISTANT
const assistantForm = document.getElementById("assistantForm");
const goalInput = document.getElementById("goalInput");
const assistantResponse = document.getElementById("assistantResponse");

assistantForm.addEventListener("submit", event => {
  event.preventDefault();

  const goal = goalInput.value.trim();
  if (!goal) return;

  assistantResponse.textContent =
    `Your learning goal: ${goal}

Here's a simple action plan:

1. Break your goal into smaller tasks.
2. Study for 25 focused minutes.
3. Take a 5-minute break.
4. Review what you have learned.
5. Track your progress.

Remember: Consistency matters more than perfection!`;

  goalInput.value = "";
});

// MOTIVATIONAL QUOTES
const quotes = [
  "Small steps every day lead to big results.",
  "You don't have to be perfect. You just have to begin.",
  "Your future is created by what you do today.",
  "Progress is progress, no matter how small.",
  "One focused hour is better than five distracted hours.",
  "Believe in your ability to learn and grow.",
  "Great things take time. Keep showing up."
];

const quoteText = document.getElementById("quoteText");
const newQuote = document.getElementById("newQuote");

function displayRandomQuote() {
  const index = Math.floor(Math.random() * quotes.length);
  quoteText.textContent = quotes[index];
}

newQuote.addEventListener("click", displayRandomQuote);

// FAITH AND REFLECTION
const faithToggle = document.getElementById("faithToggle");
const faithContent = document.getElementById("faithContent");

faithToggle.addEventListener("click", () => {
  faithContent.hidden = !faithContent.hidden;

  localStorage.setItem(
    "studyspace_faith_enabled",
    String(!faithContent.hidden)
  );
});

faithContent.hidden =
  localStorage.getItem("studyspace_faith_enabled") !== "true";

// PHONE TILT AND SHAKE
const motionButton = document.getElementById("motionButton");
const motionStatus = document.getElementById("motionStatus");
const tiltControl = document.getElementById("tiltControl");
const waterFill = document.getElementById("waterFill");
const bottle = document.getElementById("bottle");

function moveWater(angle) {
  const safeAngle = Math.max(-25, Math.min(25, angle));

  waterFill.style.transform =
    `translateX(-50%) rotate(${safeAngle}deg) scale(1.25)`;
}

tiltControl.addEventListener("input", () => {
  moveWater(Number(tiltControl.value));
});

let lastShake = 0;

function handleOrientation(event) {
  if (event.gamma === null) return;

  const angle = Math.max(-25, Math.min(25, -event.gamma * 0.7));

  tiltControl.value = angle;
  moveWater(angle);
}

function handleMotion(event) {
  const acceleration = event.acceleration;
  if (!acceleration) return;

  const x = acceleration.x || 0;
  const y = acceleration.y || 0;
  const z = acceleration.z || 0;

  const force = Math.sqrt(x * x + y * y + z * z);
  const now = Date.now();

  if (force > 12 && now - lastShake > 900) {
    lastShake = now;

    bottle.classList.remove("slushing");
    void bottle.offsetWidth;
    bottle.classList.add("slushing");

    setTimeout(() => {
      bottle.classList.remove("slushing");
    }, 1200);
  }
}

async function enablePhoneMotion() {
  if (!("DeviceOrientationEvent" in window)) {
    motionStatus.textContent =
      "Your browser does not support phone orientation. Use the slider instead.";
    return;
  }

  try {
    if (typeof DeviceOrientationEvent.requestPermission === "function") {
      const permission = await DeviceOrientationEvent.requestPermission();

      if (permission !== "granted") {
        motionStatus.textContent =
          "Motion permission was not granted. You can still use the slider.";
        return;
      }
    }

    window.addEventListener("deviceorientation", handleOrientation);
    window.addEventListener("devicemotion", handleMotion);

    motionStatus.textContent =
      "Motion enabled! Tilt your phone and shake it gently. 🌊";

    motionButton.textContent = "Motion enabled";
    motionButton.disabled = true;

  } catch {
    motionStatus.textContent =
      "Motion could not be enabled. Try the slider instead.";
  }
}

motionButton.addEventListener("click", enablePhoneMotion);

// INITIALISE APPLICATION
renderTasks();
renderGoals();
renderStudySessions();
calculateProgress();
displayRandomQuote();

console.log("StudySpace successfully loaded!");
