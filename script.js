const startScreen = document.getElementById("startScreen");
const questionScreen = document.getElementById("questionScreen");
const currentQuestionSpan = document.getElementById("currentQuestionSpan");
const scoreSpan = document.getElementById("scoreSpan");
const answersContainer = document.getElementById("answersContainer");
const progressSpan = document.getElementById("progress");
const resultScreen = document.getElementById("resultScreen");
const btnStart = document.getElementById("btnStart");
const finalResultSpan = document.getElementById("finalResult");
const btnRestart = document.getElementById("btnRestart");
const totalResultSpan = document.getElementById("totalResult");
const totalQuestionSpan = document.getElementById("totalQuestionSpan");
const questionTitle = document.getElementById("questionTitle");
const resultMessage = document.getElementById("resultMessage");

const quizQuestions = [
  {
    question: "What is the capital of France?",
    answers: [
      { text: "London", correct: false },
      { text: "Berlin", correct: false },
      { text: "Paris", correct: true },
      { text: "Madrid", correct: false },
    ],
  },
  {
    question: "Which planet is known as the Red Planet?",
    answers: [
      { text: "Venus", correct: false },
      { text: "Mars", correct: true },
      { text: "Jupiter", correct: false },
      { text: "Saturn", correct: false },
    ],
  },
  {
    question: "What is the largest ocean on Earth?",
    answers: [
      { text: "Atlantic Ocean", correct: false },
      { text: "Indian Ocean", correct: false },
      { text: "Arctic Ocean", correct: false },
      { text: "Pacific Ocean", correct: true },
    ],
  },
  {
    question: "Which of these is NOT a programming language?",
    answers: [
      { text: "Java", correct: false },
      { text: "Python", correct: false },
      { text: "Banana", correct: true },
      { text: "JavaScript", correct: false },
    ],
  },
  {
    question: "What is the chemical symbol for gold?",
    answers: [
      { text: "Go", correct: false },
      { text: "Gd", correct: false },
      { text: "Au", correct: true },
      { text: "Ag", correct: false },
    ],
  },
];

btnStart.addEventListener("click", startQuiz);

let currentIndexQuetion = 0;
let score = 0;
let totalNoOfQuestion = quizQuestions.length;
let answersDisabled = false;
function startQuiz() {
  startScreen.classList.remove("active");
  questionScreen.classList.add("active");

  showQuestion();
}

function showQuestion() {
  answersDisabled = false;

  currentQuestionSpan.innerText = currentIndexQuetion + 1;
  totalQuestionSpan.innerText = totalNoOfQuestion;
  questionTitle.innerText = quizQuestions[currentIndexQuetion].question;
  const percentage = (currentIndexQuetion / totalNoOfQuestion) * 100;
  progressSpan.style.width = percentage + "%";
  const anwers = quizQuestions[currentIndexQuetion].answers;
  answersContainer.innerHTML = "";
  anwers.forEach((answer) => {
    const button = document.createElement("button");
    button.classList.add("btn-answer");
    button.innerText = answer.text;
    button.dataset.correct = answer.correct;
    button.addEventListener("click", selectedAnswer);
    answersContainer.appendChild(button);
  });
}

function selectedAnswer(event) {
  if (answersDisabled) return;

  answersDisabled = true;

  const selectedButton = event.target;
  const isCorrect = selectedButton.dataset.correct === "true";
  console.log(selectedButton.dataset);
  Array.from(answersContainer.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    } else if (selectedButton === button) {
      selectedButton.classList.add("incorrect");
    }
  });

  if (isCorrect) {
    score++;
    scoreSpan.innerText = score;
  }

  setTimeout(() => {
    currentIndexQuetion++;
    if (currentIndexQuetion < totalNoOfQuestion) {
      showQuestion();
    } else {
      showResult();
    }
  }, 1500);
}

function showResult() {
  questionScreen.classList.remove("active");
  resultScreen.classList.add("active");

  finalResult.innerText = score;
  totalResult.innerText = quizQuestions.length;
  const percantageResult = (score / totalNoOfQuestion) * 100;

  if (percantageResult === 100) {
    resultMessage.textContent = "Perfect! You're a genius!";
  } else if (percantageResult >= 80) {
    resultMessage.textContent = "Great job! You know your stuff!";
  } else if (percantageResult >= 60) {
    resultMessage.textContent = "Good effort! Keep learning!";
  } else if (percantageResult >= 40) {
    resultMessage.textContent = "Not bad! Try again to improve!";
  } else {
    resultMessage.textContent = "Keep studying! You'll get better!";
  }
}

function restartQuiz() {
  resultScreen.classList.remove("active");
  startQuiz();
}
