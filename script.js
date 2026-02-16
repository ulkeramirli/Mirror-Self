const statements = [
  "You sometimes doubt yourself even when things are going well.",
  "You replay conversations in your head, analyzing every detail.",
  "You hide your true emotions to protect others’ feelings.",
  "You often think about what others think of you.",
  "You feel deeply, even if you don’t show it.",
  "You struggle to forgive yourself for small mistakes.",
  "You seek meaning in small daily moments.",
  "You wonder if your decisions reflect who you really are."
];

let current = 0;
let score = 0;
let selectedValue = null;

const statementEl = document.getElementById("statement");
const nextBtn = document.getElementById("nextBtn");
const options = document.querySelectorAll(".option");
const progress = document.querySelector(".progress");
const container = document.querySelector(".container");

statementEl.textContent = statements[current];

function updateProgress() {
  const percent = (current / statements.length) * 100;
  progress.style.width = percent + "%";
}

options.forEach(option => {
  option.addEventListener("click", () => {
    options.forEach(btn => btn.classList.remove("active"));
    option.classList.add("active");
    selectedValue = parseInt(option.dataset.value);
    nextBtn.disabled = false;
  });
});

nextBtn.addEventListener("click", () => {
  if (selectedValue === null) return;

  score += selectedValue;
  current++;
  selectedValue = null;
  nextBtn.disabled = true;
  options.forEach(btn => btn.classList.remove("active"));

  updateProgress();

  if (current < statements.length) {
    statementEl.style.opacity = 0;

    setTimeout(() => {
      statementEl.textContent = statements[current];
      statementEl.style.opacity = 1;
    }, 300);
  } else {
    showResult();
  }
});

function showResult() {
  let title = "";
  let description = "";
  let bodyClass = "";

  if (score <= 12) {
    title = "🌙 Quiet Observer";
    description = "You feel deeply but often keep your thoughts inside. You notice small details others miss and reflect quietly on your experiences.";
    bodyClass = "final-quiet";
  } 
  else if (score <= 24) {
    title = "🌸 Gentle Soul";
    description = "You care softly and think often. Your empathy allows you to connect with others on a meaningful level.";
    bodyClass = "final-gentle";
  } 
  else {
    title = "🌷 Soft Perfectionist";
    description = "You hold high expectations for yourself and continuously seek growth. Your introspection is both your guide and challenge.";
    bodyClass = "final-soft";
  }

  document.body.className = bodyClass;

  container.innerHTML = `
    <h1 class="result-title">${title}</h1>
    <p class="result-text">${description}</p>
    <button class="restart-btn" type="button">Restart</button>
  `;

  document.querySelector(".restart-btn")
    .addEventListener("click", () => location.reload());
}
