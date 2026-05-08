document.addEventListener("DOMContentLoaded", () => {
  const questiontext = document.getElementById("question-text");
  const choiceslist = document.getElementById("choices-list");
  const nextbtn = document.getElementById("next-btn");
  const Questioncontainer = document.getElementById("Question-container");
  const resultcontainer = document.getElementById("result-container");
  const scorecard = document.getElementById("score");
  const restartbutton = document.getElementById("restart-button");
  const startbutton = document.getElementById("start-button");

  const Questions = [
    {
      Question: "What is the national bird??",
      Options: ["cheetah", "tiger", "peacock", "cock"],
      answer: "peacock",
    },
    {
      Question: "What is the national fruit??",
      Options: ["watermelon", "mango", "apple", "grapes"],
      answer: "mango",
    },
    {
      Question: "who is the educational minister of india??",
      Options: [
        "Om Birla",
        "Dharmendar Pradhan",
        "Jagdeep Rathore",
        "Nitya Singh",
      ],
      answer: "Dharmendar Pradhan",
    },
  ];

  let currentQuestionIndex = 0;
  let score = 0;

  startbutton.addEventListener("click", () => {
    startbutton.classList.add("hidden");
    Questioncontainer.classList.remove("hidden");
    resultcontainer.classList.add("hidden");
    showQuestion();
  });
  function showQuestion() {
    nextbtn.classList.add("hidden");
    questiontext.textContent = Questions[currentQuestionIndex].Question;
    choiceslist.innerHTML = "";
    Questions[currentQuestionIndex].Options.forEach((element) => {
      const li = document.createElement("li");
      li.textContent = element;
      li.addEventListener("click", () => {
        selectans(element, li);
      });
      choiceslist.appendChild(li);
    });
    function selectans(choice, li) {
      const allChoices = choiceslist.querySelectorAll("li");
      allChoices.forEach((item) => {
        item.style.pointerEvents = "none";
      });
      if (choice == Questions[currentQuestionIndex].answer) {
        score++;
        li.classList.add("correct");
      } else {
        li.classList.add("wrong");
      }
      setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < Questions.length) {
          showQuestion();
        } else {
          showresult();
        }
      }, 250);
    }
  }
  function showresult() {
    resultcontainer.classList.remove("hidden");
    Questioncontainer.classList.add("hidden");
    scorecard.textContent = `${score} out of ${Questions.length}`;
  }
  restartbutton.addEventListener("click", () => {
    resultcontainer.classList.add("hidden");
    startbutton.classList.remove("hidden");
    currentQuestionIndex = 0;
    score = 0;
  });
});
