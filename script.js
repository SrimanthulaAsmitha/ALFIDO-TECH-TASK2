const questions = [
  {
    q: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "None",
      "Hyper Tool"
    ],
    answer: 0
  },
  {
    q: "CSS is used for?",
    options: ["Logic", "Design", "Database", "Server"],
    answer: 1
  },
  {
    q: "JavaScript runs in?",
    options: ["Browser", "Server", "Machine", "Compiler"],
    answer: 0
  },
  {
    q: "Which is frontend framework?",
    options: ["React", "Node", "MongoDB", "SQL"],
    answer: 0
  },
  {
    q: "What is Git used for?",
    options: ["Version control", "Design", "Game", "Music"],
    answer: 0
  }
];

let index = 0;
let score = 0;

// ⏱ 25 minutes timer
let time = 25 * 60;

let timer;

// START QUIZ
function startQuiz() {
  document.getElementById("home").classList.add("hide");
  document.getElementById("quizBox").classList.remove("hide");

  loadQuestion();
  startTimer();
}

// LOAD QUESTION
function loadQuestion() {
  const q = questions[index];

  document.getElementById("progress").innerText =
    `${index + 1}/${questions.length}`;

  document.getElementById("question").innerText = q.q;

  const optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";

  q.options.forEach((opt, i) => {
    const div = document.createElement("div");
    div.classList.add("option");
    div.innerText = opt;

    div.onclick = () => selectAnswer(div, i);

    optionsDiv.appendChild(div);
  });
}

// SELECT ANSWER
function selectAnswer(element, i) {
  const correct = questions[index].answer;

  if (i === correct) {
    element.classList.add("correct");
    score++;
  } else {
    element.classList.add("wrong");
  }

  // disable clicks
  document.querySelectorAll(".option").forEach(opt => {
    opt.style.pointerEvents = "none";
  });
}

// NEXT QUESTION
function nextQuestion() {
  index++;

  if (index < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

// TIMER
function startTimer() {
  timer = setInterval(() => {
    time--;

    let min = Math.floor(time / 60);
    let sec = time % 60;

    document.getElementById("timer").innerText =
      `Time: ${min}:${sec < 10 ? "0" + sec : sec}`;

    if (time <= 0) {
      clearInterval(timer);
      showResult();
    }
  }, 1000);
}

// SHOW RESULT
function showResult() {
  clearInterval(timer);

  document.getElementById("quizBox").classList.add("hide");
  document.getElementById("resultBox").classList.remove("hide");

  document.getElementById("score").innerText =
    `Your Score: ${score} / ${questions.length}`;
}

// RESTART
function restartQuiz() {
  index = 0;
  score = 0;
  time = 25 * 60;

  document.getElementById("resultBox").classList.add("hide");
  document.getElementById("home").classList.remove("hide");
}