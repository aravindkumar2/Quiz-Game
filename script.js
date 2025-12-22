const introPage = document.getElementById("introPage");
const playPage = document.getElementById("playPage");
const finishPage = document.getElementById("finishPage");

const playBtn = document.getElementById("playBtn");
const replayBtn = document.getElementById("replayBtn");

const quizQuestion = document.getElementById("quizQuestion");
const optionWrapper = document.getElementById("optionWrapper");

const qNumber = document.getElementById("qNumber");
const qTotal = document.getElementById("qTotal");
const points = document.getElementById("points");
const tracker = document.getElementById("tracker");

const finalPoints = document.getElementById("finalPoints");
const maxPoints = document.getElementById("maxPoints");
const summaryMsg = document.getElementById("summaryMsg");

const questionsData = [
  {
    q: "Which company developed Java?",
    options: [
      { text: "Microsoft", correct: false },
      { text: "Sun Microsystems", correct: true },
      { text: "Google", correct: false },
      { text: "Apple", correct: false }
    ]
  },
  {
    q: "Which keyword is used to define a class in Java?",
    options: [
      { text: "object", correct: false },
      { text: "struct", correct: false },
      { text: "class", correct: true },
      { text: "define", correct: false }
    ]
  },
  {
    q: "Which data type is used to store true or false values?",
    options: [
      { text: "int", correct: false },
      { text: "boolean", correct: true },
      { text: "String", correct: false },
      { text: "float", correct: false }
    ]
  },
  {
    q: "Which symbol is used to end a statement in Java?",
    options: [
      { text: ",", correct: false },
      { text: ":", correct: false },
      { text: ";", correct: true },
      { text: ".", correct: false }
    ]
  },
  {
    q: "Which method is the entry point of a Java program?",
    options: [
      { text: "start()", correct: false },
      { text: "main()", correct: true },
      { text: "run()", correct: false },
      { text: "execute()", correct: false }
    ]
  }
];


let index = 0;
let score = 0;
let lockOption = false;

qTotal.textContent = questionsData.length;
maxPoints.textContent = questionsData.length;

playBtn.addEventListener("click", startGame);
replayBtn.addEventListener("click", restartGame);

function startGame() {
  index = 0;
  score = 0;
  points.textContent = score;

  introPage.classList.remove("active");
  playPage.classList.add("active");

  displayQuestion();
}

function displayQuestion() {
  lockOption = false;

  const data = questionsData[index];

  qNumber.textContent = index + 1;
  quizQuestion.textContent = data.q;

  optionWrapper.innerHTML = ""; 

  const progressPercent = (index / questionsData.length) * 100;
  tracker.style.width = progressPercent + "%";

 
  for (let i = 0; i < data.options.length; i++) {
    const opt = data.options[i];

    const btn = document.createElement("button");
    btn.textContent = opt.text;
    btn.className = "ansBtn";
    btn.setAttribute("data-correct", opt.correct);

    btn.onclick = chooseOption;

    optionWrapper.appendChild(btn);
  }
}

function chooseOption(event) {
  if (lockOption) {
    return;
  }
  lockOption = true;

  const selected = event.target;
  const valid = selected.getAttribute("data-correct") === "true";

  const buttons = optionWrapper.children;
  for (let i = 0; i < buttons.length; i++) {
    const b = buttons[i];
    if (b.getAttribute("data-correct") === "true") {
      b.classList.add("right");
    } else if (b === selected) {
      b.classList.add("wrong");
    }
  }


  if (valid) {
    score++;
    points.textContent = score;
  }

  setTimeout(function () {
    index++;
    if (index < questionsData.length) {
      displayQuestion();
    } else {
      showFinish();
    }
  }, 900);
}

function showFinish() {
  playPage.classList.remove("active");
  finishPage.classList.add("active");

  finalPoints.textContent = score;

  const Marks = score;

  if (Marks === 5) {
    summaryMsg.textContent = "Excellent!";
  } else if (Marks >= 4) {
    summaryMsg.textContent = "Great Work!";
  } else if (Marks >= 3) {
    summaryMsg.textContent = "Good Try!";
  } else {
    summaryMsg.textContent = "Keep practicing!";
  }
}

function restartGame() {
  finishPage.classList.remove("active");
  startGame();
}
