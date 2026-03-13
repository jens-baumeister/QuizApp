let currentQuestion = 0;

let rightQuestions = 0;

function init() {
  document.getElementById("all-questions").innerHTML = questions.length;

  showQuestion();
}

function showQuestion() {
  if (currentQuestion >= questions.length) {
    document.getElementById("endofgame").style = "";
    document.getElementById("game-card").style = "display: none";

    document.getElementById("amount-of-questions").innerHTML = questions.length;

    document.getElementById("correct-questions").innerHTML = rightQuestions;
  } else {
    let percent = (currentQuestion + 1) / questions.length;
    percent = Math.round(percent * 100);
    document.getElementById("progress-bar").innerHTML = `${percent}%`;
    document.getElementById("progress-bar").style = `width: ${percent}%`;

    let question = questions[currentQuestion];

    document.getElementById("current-question").innerHTML = currentQuestion + 1;
    document.getElementById("questiontext").innerHTML = question["question"];
    document.getElementById("answer_1").innerHTML = question["answer_1"];
    document.getElementById("answer_2").innerHTML = question["answer_2"];
    document.getElementById("answer_3").innerHTML = question["answer_3"];
    document.getElementById("answer_4").innerHTML = question["answer_4"];
  }
}

function answer(choice) {
  let question = questions[currentQuestion];
  let selectedAnswerNumber = choice.slice(-1);

  let idOfRightAnswer = `answer_${question["right_answer"]}`;

  if (selectedAnswerNumber == question["right_answer"]) {
    document.getElementById(choice).parentNode.classList.add("bg-success");
    rightQuestions++;
  } else {
    document.getElementById(choice).parentNode.classList.add("bg-danger");
    document
      .getElementById(idOfRightAnswer)
      .parentNode.classList.add("bg-success");
  }

  document.getElementById("next-button").disabled = false;
}

function nextQuestion() {
  currentQuestion++;
  resetAnswerButton();
  showQuestion();

  document.getElementById("next-button").disabled = true;
}

function resetAnswerButton() {
  for (let i = 1; i <= 4; i++) {
    const element = document.getElementById(`answer_${i}`).parentNode;
    element.classList.remove("bg-danger", "bg-success");
  }
}

function endDialog() {
  document.getElementById("endofgame").style = "display: none";
  document.getElementById("game-card").style = "";
  currentQuestion = 0;
  init();
}
