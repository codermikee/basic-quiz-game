const questions = [
  // Science 
  {
    question: "Which state of matter has a definite shape and volume?",
    answers: [
      { text: "Solid", correct: true },
      { text: "Liquid", correct: false },
      { text: "Gas", correct: false }
    ]
  },
  {
    question: "What process do plants use to make food using sunlight?",
    answers: [
      { text: "Photosynthesis", correct: true },
      { text: "Respiration", correct: false },
      { text: "Evaporation", correct: false }
    ]
  },
  {
    question: "Which planet is known as the Red Planet?",
    answers: [
      { text: "Mars", correct: true },
      { text: "Jupiter", correct: false },
      { text: "Venus", correct: false }
    ]
  },
  {
    question: "Water changes from liquid to gas during which process?",
    answers: [
      { text: "Evaporation", correct: true },
      { text: "Condensation", correct: false },
      { text: "Freezing", correct: false }
    ]
  },

  // Programming 
  {
    question: "What does HTML stand for?",
    answers: [
      { text: "Hyper Text Markup Language", correct: true },
      { text: "Home Tool Markup Language", correct: false },
      { text: "Hyperlinks and Text Markup", correct: false }
    ]
  },
  {
    question: "Which language is mainly used to add style (colors, layout) to web pages?",
    answers: [
      { text: "CSS", correct: true },
      { text: "Python", correct: false },
      { text: "SQL", correct: false }
    ]
  },
  {
    question: "In programming, what is a variable?",
    answers: [
      { text: "A place to store a value", correct: true },
      { text: "A type of loop", correct: false },
      { text: "A graphic on the screen", correct: false }
    ]
  },
  {
    question: "What does a loop do in code?",
    answers: [
      { text: "Repeats a set of instructions", correct: true },
      { text: "Stores data permanently", correct: false },
      { text: "Draws images", correct: false }
    ]
  },

  // History 
  {
    question: "Who was the first President of the United States?",
    answers: [
      { text: "George Washington", correct: true },
      { text: "Abraham Lincoln", correct: false },
      { text: "Thomas Jefferson", correct: false }
    ]
  },
  {
    question: "Which ancient civilization built the pyramids in Egypt?",
    answers: [
      { text: "The Egyptians", correct: true },
      { text: "The Romans", correct: false },
      { text: "The Greeks", correct: false }
    ]
  },
  {
    question: "The Declaration of Independence declared the American colonies independent from which country?",
    answers: [
      { text: "Great Britain", correct: true },
      { text: "Spain", correct: false },
      { text: "France", correct: false }
    ]
  },
  {
    question: "Which invention helped people communicate over long distances in the 19th century?",
    answers: [
      { text: "The telegraph", correct: true },
      { text: "The light bulb", correct: false },
      { text: "The airplane", correct: false }
    ]
  }
];

let currentQuestionIndex = 0;
let score = 0;
let totalQuestions = 0;
let quizQuestions = [];

const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const nextButton = document.getElementById("next-btn");
const scoreElement = document.getElementById("score");
const modeModal = document.getElementById("mode-modal");
const fastBtn = document.getElementById("fast-btn");
const challengeBtn = document.getElementById("challenge-btn");

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildQuestionPool(desired) {
  let pool = [];
  while (pool.length < desired) {
    pool = pool.concat(shuffle(questions));
  }
  return pool.slice(0, desired);
}

function startQuiz(mode) {
  totalQuestions = mode === 'fast' ? 5 : 10;
  quizQuestions = buildQuestionPool(totalQuestions);
  currentQuestionIndex = 0;
  score = 0;
  nextButton.textContent = "Next";
  scoreElement.textContent = "";
  modeModal.style.display = "none";
  showQuestion();
  nextButton.style.display = "none";
  nextButton.onclick = () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < totalQuestions) {
      showQuestion();
      nextButton.style.display = "none";
    } else {
      showScore();
    }
  };
}

function showQuestion() {
  resetState();
  let currentQuestion = quizQuestions[currentQuestionIndex];
  questionElement.textContent = currentQuestion.question;
  questionElement.classList.remove("fade-in");
  void questionElement.offsetWidth;
  questionElement.classList.add("fade-in");

  currentQuestion.answers.forEach(answer => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("answer-btn", "fade-in");
    button.addEventListener("click", () => selectAnswer(answer.correct, button));
    answersElement.appendChild(button);
  });
}

function resetState() {
  answersElement.innerHTML = "";
}

function selectAnswer(correct, btn) {
  Array.from(answersElement.children).forEach(b => b.disabled = true);
  btn.style.transform = "scale(0.98)";
  if (correct) {
    score++;
    btn.style.background = "#2ecc71";
    btn.style.color = "#fff";
  } else {
    btn.style.background = "#e74c3c";
    btn.style.color = "#fff";
  }
  nextButton.style.display = "inline-block";
}

function showScore() {
  resetState();
  questionElement.textContent = "Quiz Finished!";
  scoreElement.textContent = `Your Score: ${score} / ${totalQuestions}`;
  nextButton.textContent = "Restart";
  nextButton.style.display = "inline-block";
  nextButton.onclick = () => restartQuiz();
}

function restartQuiz() {
  modeModal.style.display = "flex";
  nextButton.style.display = "none";
  scoreElement.textContent = "";
}

fastBtn.addEventListener('click', () => startQuiz('fast'));
challengeBtn.addEventListener('click', () => startQuiz('challenge'));

const style = document.createElement('style');
style.innerHTML = `
.fade-in {
  animation: fadeInUp 0.5s cubic-bezier(.7,.2,.3,1);
}
`;
document.head.appendChild(style);
