let currentQuestion = 0;

function init() {
  document.getElementById("all-questions").innerHTML = questions.length;

  showQuestion();
};

function showQuestion() {

  if (currentQuestion >= questions.length){
    openDialog();
  }
  else {
  let question = questions[currentQuestion];

  document.getElementById("current-question").innerHTML = currentQuestion +1;
  document.getElementById("questiontext").innerHTML = question["question"];
  document.getElementById("answer_1").innerHTML = question["answer_1"];
  document.getElementById("answer_2").innerHTML = question["answer_2"];
  document.getElementById("answer_3").innerHTML = question["answer_3"];
  document.getElementById("answer_4").innerHTML = question["answer_4"];
  }
};

function answer(choice) {
  let question = questions[currentQuestion];
  let selectedAnswerNumber = choice.slice(-1);

  let idOfRightAnswer = `answer_${question["right_answer"]}`;

  if (selectedAnswerNumber == question["right_answer"]) {
    document.getElementById(choice).parentNode.classList.add("bg-success");
  } else {
    document.getElementById(choice).parentNode.classList.add("bg-danger");
    document
      .getElementById(idOfRightAnswer)
      .parentNode.classList.add("bg-success");
  }

  document.getElementById("next-button").disabled = false;
};

function nextQuestion() {
  currentQuestion++;
  resetAnswerButton();
  showQuestion();

  document.getElementById("next-button").disabled = true;
};

function resetAnswerButton() {
  for (let i = 1; i <= 4; i++) {
    const element = document.getElementById(`answer_${i}`).parentNode;
    element.classList.remove("bg-danger", "bg-success");
  };
};

function openDialog() {

    document.getElementById('endofgame').showModal();
}

function endDialog(dialogChoice) {
  if (dialogChoice == 'again'){
    document.getElementById('endofgame').close();
    currentQuestion = 0;
    init();
  }
  else {
    document.getElementById('endofgame').close();
  }
};
