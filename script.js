const messages = [
  "You're doing better than you think.",
  "Small progress is still progress.",
  "Take a breath. You've got this.",
  "Someone is proud of you right now.",
  "This moment doesn't define you.",
  "You're allowed to rest.",
  "Your effort matters, even unseen.",
  "Howdy tiger"
];

const colors = [
  ["#6a5cff", "#ff5ca8"],
  ["#00b4d8", "#90e0ef"],
  ["#f72585", "#7209b7"],
  ["#38b000", "#9ef01a"],
  ["#ff9e00", "#ff5400"],
];

const messageEl = document.getElementById("message");
const button = document.getElementById("boost-btn");

button.addEventListener("click", () => {
  const message = messages[Math.floor(Math.random() * messages.length)];
  const [c1, c2] = colors[Math.floor(Math.random() * colors.length)];
  messageEl.textContent = message;
  document.body.style.background = `linear-gradient(135deg, ${c1}, ${c2})`;
});
const resetBtn = document.getElementById("reset-btn");
resetBtn.addEventListener("click", () => {
  messageEl.textContent = "Press the button for a boost.";
  document.body.style.background = "linear-gradient(135deg, #6a5cff, #ff5ca8)";
});
