let score = 0;
let streak = 0;
let level = 1;
let progress = 0;
let correctAnswer;
let timer;
let time = 10;
let gameActive = false;

function startGame() {
  document.getElementById("endScreen").classList.add("hidden");

  score = 0;
  streak = 0;
  level = 1;
  progress = 0;
  gameActive = true;

  nextQuestion();
}

function stopGame() {
  gameActive = false;
  clearInterval(timer);

  document.getElementById("question").textContent = "Game stopped";
  document.getElementById("answers").innerHTML = "";
}

function generateQuestion() {
  let max = 10 + level * 5;

  let a = Math.floor(Math.random() * max);
  let b = Math.floor(Math.random() * max);

  let ops = ["+", "-", "×"];
  let op = ops[Math.floor(Math.random() * ops.length)];

  if (op === "-" && a < b) [a, b] = [b, a];

  if (op === "+") correctAnswer = a + b;
  if (op === "-") correctAnswer = a - b;
  if (op === "×") correctAnswer = a * b;

  document.getElementById("question").textContent = `${a} ${op} ${b}`;

  generateAnswers();
}

function generateAnswers() {
  let answers = [correctAnswer];

  while (answers.length < 4) {
    let fake = correctAnswer + Math.floor(Math.random() * 10 - 5);
    if (fake >= 0 && !answers.includes(fake)) answers.push(fake);
  }

  answers.sort(() => Math.random() - 0.5);

  const container = document.getElementById("answers");
  container.innerHTML = "";

  answers.forEach(a => {
    const btn = document.createElement("button");
    btn.textContent = a;
    btn.onclick = () => checkAnswer(a);
    container.appendChild(btn);
  });
}

function checkAnswer(ans) {
  if (!gameActive) return;

  if (ans === correctAnswer) {
    score += 10 + time;
    streak++;
    progress += 10;

    if (streak % 5 === 0) level++;
  } else {
    streak = 0;
    progress = Math.max(0, progress - 10);
  }

  updateUI();

  if (progress >= 100) return showEndScreen("win");
  if (progress === 0 && streak === 0) return showEndScreen("lose");

  nextQuestion();
}

function nextQuestion() {
  clearInterval(timer);

  time = Math.max(3, 10 - level);

  generateQuestion();
  updateUI();
  startTimer();
}

function startTimer() {
  let maxTime = time;

  timer = setInterval(() => {
    time--;

    let percent = (time / maxTime) * 100;
    document.getElementById("timer-fill").style.width = percent + "%";

    if (time <= 0) {
      streak = 0;
      progress = Math.max(0, progress - 10);

      if (progress === 0) return showEndScreen("lose");

      nextQuestion();
    }
  }, 1000);
}

function updateUI() {
  document.getElementById("score").textContent = score;
  document.getElementById("streak").textContent = streak;
  document.getElementById("level").textContent = level;
  document.getElementById("progress-fill").style.width = progress + "%";
}

function showEndScreen(type) {
  gameActive = false;
  clearInterval(timer);

  const screen = document.getElementById("endScreen");
  const title = document.getElementById("endTitle");
  const scoreText = document.getElementById("endScore");

  screen.classList.remove("hidden");

  title.textContent = type === "win" ? "🎉 You Win!" : "💥 Game Over!";
  scoreText.textContent = "Score: " + score;
}
































