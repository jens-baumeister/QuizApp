let currentQuestion = 0;

function init() {
  document.getElementById("all-questions").innerHTML = questions.length;
  showQuestion();
}

function showQuestion() {
  let question = questions[currentQuestion];

  document.getElementById("questiontext").innerHTML = question["question"];
  document.getElementById("answer_1").innerHTML = question["answer_1"];
  document.getElementById("answer_2").innerHTML = question["answer_2"];
  document.getElementById("answer_3").innerHTML = question["answer_3"];
  document.getElementById("answer_4").innerHTML = question["answer_4"];
}

function answer(choice){
    let question = questions[currentQuestion]
    // console.log('Selected answer is', choice);
    let selectedAnswerNumber = choice.slice(-1);
    // console.log('selectedAnswerNumber is', selectedAnswerNumber)
    // console.log('Current right Answer is', question['right_answer']);
    
    if (selectedAnswerNumber == question['right_answer']) {
        console.log('Die Antwort ist KORREKT!!!');
        document.getElementById(choice).parentNode.classList.add('bg-success')       
    }
    else {
        console.log('Die Antwort ist FALSCH!!!');
        document.getElementById(choice).parentNode.classList.add('bg-danger')
        
    };
}