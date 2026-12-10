// STUDYSPACE REMINDER SYSTEM

const reminders = [
  {
    type: "A LITTLE REMINDER 🌱",
    message: "You don't have to figure everything out today. Just take the next step."
  },
  {
    type: "FAITH MOMENT ✨",
    message: "Be strong and courageous. You are not alone. — Joshua 1:9"
  },
  {
    type: "STUDY ENCOURAGEMENT 📚",
    message: "Every page you read brings you closer to your goals."
  },
  {
    type: "TAKE A BREATH 🌿",
    message: "Rest is productive too. Give yourself permission to pause."
  },
  {
    type: "KEEP GOING 💚",
    message: "Your progress doesn't have to look like anybody else's."
  }
];

const reminderPopup = document.getElementById("reminderPopup");
const reminderType = document.getElementById("reminderType");
const reminderMessage = document.getElementById("reminderMessage");
const closeReminder = document.getElementById("closeReminder");

let reminderIndex = 0;

function showReminder() {
  if (!reminderPopup) return;

  const reminder = reminders[reminderIndex];

  reminderType.textContent = reminder.type;
  reminderMessage.textContent = reminder.message;

  reminderPopup.classList.add("show");

  reminderIndex = (reminderIndex + 1) % reminders.length;
}

if (reminderPopup) {
  const enabled =
    localStorage.getItem("studyspace_reminders") !== "false";

  if (enabled) {
    setTimeout(showReminder, 30000);
  }
}

if (closeReminder) {
  closeReminder.addEventListener("click", () => {
    reminderPopup.classList.remove("show");
  });
}

// Allow reminders to appear periodically during study.
if (reminderPopup &&
    localStorage.getItem("studyspace_reminders") !== "false") {
  setInterval(() => {
    if (document.visibilityState === "visible") {
      showReminder();
    }
  }, 15 * 60 * 1000);
}
