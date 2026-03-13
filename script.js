let currentQuestion = 0;

let rightQuestions = 0;

let AUDIO_SUCCESS = new Audio('./assets/sounds/right.mp3')
let AUDIO_FAIL = new Audio('./assets/sounds/wrong.mp3')

function init() {
  document.getElementById("all-questions").innerHTML = questions.length;

  showQuestion();
}

function showQuestion() {
  if (gameIsOver()) {
    showEndScreen()    
  } 
  else {
    showNextQuestion()
  }
}

function answer(choice) {
  let question = questions[currentQuestion];
  let selectedAnswerNumber = choice.split("_")[1];

  let idOfRightAnswer = `answer_${question["right_answer"]}`;

  if (selectedAnswer(selectedAnswerNumber, question)) {
    rightAnswer(choice)
    
  } else {
    wrongAnswer(choice, idOfRightAnswer)
  }

  document.getElementById("next-button").disabled = false;
}

function selectedAnswer(selectedAnswerNumber, question) {
  return +selectedAnswerNumber === question.right_answer
}

function rightAnswer(choice){
  document.getElementById(choice).parentNode.classList.add("bg-success");
    AUDIO_SUCCESS.play()
    rightQuestions++;
}

function wrongAnswer(choice, idOfRightAnswer) {
  document.getElementById(choice).parentNode.classList.add("bg-danger");
    document
      .getElementById(idOfRightAnswer)
      .parentNode.classList.add("bg-success");
      AUDIO_FAIL.play()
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

function showNextQuestion() {
  updateProgressBar()

    let question = questions[currentQuestion];

    document.getElementById("current-question").innerHTML = currentQuestion + 1;
    document.getElementById("questiontext").innerHTML = question["question"];
    document.getElementById("answer_1").innerHTML = question["answer_1"];
    document.getElementById("answer_2").innerHTML = question["answer_2"];
    document.getElementById("answer_3").innerHTML = question["answer_3"];
    document.getElementById("answer_4").innerHTML = question["answer_4"];
}

function updateProgressBar() {
  let percent = (currentQuestion + 1) / questions.length;
    percent = Math.round(percent * 100);
    document.getElementById("progress-bar").innerHTML = `${percent}%`;
    document.getElementById("progress-bar").style = `width: ${percent}%`;
}

function gameIsOver() {
  return currentQuestion >= questions.length
}

function showEndScreen() {
  document.getElementById("endofgame").style = "";
    document.getElementById("game-card").style = "display: none";

    document.getElementById("amount-of-questions").innerHTML = questions.length;

    document.getElementById("correct-questions").innerHTML = rightQuestions;
}

function restartQuiz() {
  document.getElementById("endofgame").style = "display: none";
  document.getElementById("game-card").style = "";
  currentQuestion = 0;
  init();
}
