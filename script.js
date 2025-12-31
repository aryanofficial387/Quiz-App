// 🔊 Sound Effects
const correctSound = new Audio("https://www.soundjay.com/buttons/sounds/button-3.mp3");
const wrongSound = new Audio("https://www.soundjay.com/buttons/sounds/button-10.mp3");

// 🧠 Question Bank
const quizData = {
  html: [
    {q:"HTML stands for?",o:["Hyper Text Markup Language","High Text","None","Tool"],a:0,d:"easy"},
    {q:"Image tag?",o:["img","image","src","pic"],a:0,d:"easy"},
    {q:"Anchor tag?",o:["a","link","href","nav"],a:0,d:"easy"},
    {q:"HTML is ___ language?",o:["Markup","Programming","Logic","None"],a:0,d:"medium"},
    {q:"Semantic tag?",o:["header","div","span","b"],a:0,d:"medium"},
    {q:"Inline element?",o:["span","div","section","article"],a:0,d:"medium"},
    {q:"DOCTYPE is for?",o:["Version","Style","JS","Link"],a:0,d:"hard"},
    {q:"HTML5 feature?",o:["Audio","Table","Font","None"],a:0,d:"hard"},
    {q:"Form tag used for?",o:["User input","Style","Links","Layout"],a:0,d:"hard"}
  ],
  css: [
    {q:"CSS stands for?",o:["Cascading Style Sheets","Creative","None","Color"],a:0,d:"easy"},
    {q:"Text color property?",o:["color","font","bg","fill"],a:0,d:"easy"},
    {q:"ID selector?",o:["#",".","*","@"],a:0,d:"easy"},
    {q:"Flexbox used for?",o:["Layout","Color","Text","Anim"],a:0,d:"medium"},
    {q:"Relative unit?",o:["em","px","cm","mm"],a:0,d:"medium"},
    {q:"z-index works with?",o:["position","float","clear","none"],a:0,d:"medium"},
    {q:"display:none does?",o:["Removes","Hides","Shrinks","Moves"],a:0,d:"hard"},
    {q:"Media queries?",o:["Responsive","Font","JS","HTML"],a:0,d:"hard"},
    {q:"Box model includes?",o:["Padding","Margin","Border","All"],a:3,d:"hard"}
  ],
  js: [
    {q:"JS runs in?",o:["Browser","Server","Both","None"],a:2,d:"easy"},
    {q:"Variable keyword?",o:["var","int","num","define"],a:0,d:"easy"},
    {q:"Console output?",o:["console.log","print","echo","out"],a:0,d:"easy"},
    {q:"Strict comparison?",o:["===","==","=","!="],a:0,d:"medium"},
    {q:"Async function?",o:["setTimeout","for","if","switch"],a:0,d:"medium"},
    {q:"DOM stands for?",o:["Document Object Model","Data Obj","None","Method"],a:0,d:"medium"},
    {q:"Closure relates to?",o:["Scope","Loop","Array","Class"],a:0,d:"hard"},
    {q:"JS typed language?",o:["Dynamic","Static","Strong","None"],a:0,d:"hard"},
    {q:"NaN means?",o:["Not a Number","Null","Zero","Undefined"],a:0,d:"hard"}
  ]
};

// 🎯 Elements
const category = document.getElementById("category");
const difficulty = document.getElementById("difficulty");
const questionEl = document.getElementById("question");
const options = document.querySelectorAll(".option");
const timerEl = document.getElementById("timer");
const counterEl = document.getElementById("counter");
const progressBar = document.getElementById("progress-bar");
const finalScoreEl = document.getElementById("finalScore");
const darkToggle = document.getElementById("darkToggle");

let questions = [];
let index = 0;
let score = 0;
let time = 30;
let interval;

// 🔀 Shuffle
function shuffle(arr) {
  return arr.sort(() => Math.random() - 0.5);
}

// ▶ Start Quiz
function startQuiz() {
  clearInterval(interval);
  time = 30;
  index = 0;
  score = 0;
  finalScoreEl.textContent = "";

  const filtered = quizData[category.value]
    .filter(q => q.d === difficulty.value);

  questions = shuffle([...filtered]).slice(0, 5);
  loadQuestion();
}

// ❓ Load Question
function loadQuestion() {
  if (index >= questions.length) {
    questionEl.textContent = "Quiz Completed 🎉";
    document.getElementById("options").style.display = "none";
    finalScoreEl.textContent = `Final Score: ${score} / ${questions.length}`;
    progressBar.style.width = "100%";
    clearInterval(interval);
    return;
  }

  document.getElementById("options").style.display = "block";

  progressBar.style.width = `${(index / questions.length) * 100}%`;
  counterEl.textContent = `Question ${index + 1} / ${questions.length}`;
  questionEl.textContent = questions[index].q;

  options.forEach((btn, i) => {
    btn.textContent = questions[index].o[i];
    btn.onclick = () => checkAnswer(i);
  });

  startTimer();
}

// ✅ Check Answer
function checkAnswer(i) {
  if (i === questions[index].a) {
    score++;
    correctSound.play();
  } else {
    wrongSound.play();
  }
  index++;
  loadQuestion();
}

// ⏱ Timer (30s)
function startTimer() {
  clearInterval(interval);
  time = 30;
  timerEl.textContent = `⏱️ ${time}s`;

  interval = setInterval(() => {
    time--;
    timerEl.textContent = `⏱️ ${time}s`;
    if (time === 0) {
      index++;
      loadQuestion();
    }
  }, 1000);
}

// 🌙 Dark Mode
darkToggle.onclick = () => document.body.classList.toggle("dark");

// 🔄 Events
category.onchange = startQuiz;
difficulty.onchange = startQuiz;
document.getElementById("next").onclick = () => {
  index++;
  loadQuestion();
};
document.getElementById("restart").onclick = startQuiz;

// 🚀 Start
startQuiz();
