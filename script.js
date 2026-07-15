let questions = document.querySelector("#question");
let option = document.querySelectorAll(".options");
let next = document.querySelector("#next");
let scores = document.querySelector("#score");
let hi = document.querySelector(".hi");
let currQ = 0;
let score = 0;
let question = [
  "What does HTML stand for?",
  "Which language is used to style web pages?",
  "Which language is used to make web pages interactive?",
  "Which HTML tag is used to create a paragraph?",
  "Which symbol is used for comments in JavaScript?",
  "Which method selects an element by its id?",
  "Which keyword is used to declare a variable in JavaScript?",
  "Which company developed JavaScript?",
  "Which operator is used for addition in JavaScript?",
  "Which HTML tag is used to insert an image?",
];

let options = [
  [
    "Hyper Text Markup Language",
    "High Text Machine Language",
    "Home Tool Markup Language",
    "Hyper Tool Machine Language",
  ],

  ["CSS", "HTML", "Python", "C++"],

  ["JavaScript", "SQL", "Java", "PHP"],

  ["<p>", "<h1>", "<div>", "<span>"],

  ["//", "##", "**", "<!-- -->"],

  ["getElementById()", "queryClass()", "selectId()", "findElement()"],

  ["let", "echo", "print", "define"],

  ["Netscape", "Microsoft", "Google", "Apple"],

  ["+", "-", "*", "/"],

  ["<img>", "<image>", "<picture>", "<src>"],
];

let answers = [
  "Hyper Text Markup Language",
  "CSS",
  "JavaScript",
  "<p>",
  "//",
  "getElementById()",
  "let",
  "Netscape",
  "+",
  "<img>",
];

const showquestion = () => {
  questions.innerText = question[currQ];

  option.forEach((btn, idx) => {
    btn.innerText = options[currQ][idx];
    option.forEach((button) => {
      button.disabled = false;
      btn.style.backgroundColor = "";
      btn.style.color = "";
    });
  });
};

next.addEventListener("click", () => {
  if (currQ < question.length - 1) {
    currQ++;
    showquestion();
  } else {
    questions.innerText = "Quiz Finished";
    scores.innerText = `Your score is ${score} / 10`;
    scores.classList.remove("hide");
    hi.classList.add("hi");
  }
});

option.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (btn.innerText === answers[currQ]) {
      btn.style.backgroundColor = "green";
      btn.style.color = "white";
      score++;
    } else {
      btn.style.backgroundColor = "red";
      btn.style.color = "white";
    }
    option.forEach((button) => {
      button.disabled = true;
    });
  });
});


showquestion();
