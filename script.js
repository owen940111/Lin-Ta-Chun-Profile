var correctAnswer = 7;


function checkAnswer() {
    var userInput = Number(document.querySelector("#guess").value);
    var inputBox = document.querySelector("#guess").value;
    var resultBox = document.querySelector("#result");

    if (userInput == correctAnswer) {
        resultBox.value = "Correct!\n" + "The answer is 7!"
    }
    else if (userInput < correctAnswer) {
        resultBox.value = "Your answer is too low."
    }
    else {
        resultBox.value = "Your answer is too high."
    }

}

function showAnswer() {
    document.querySelector("#result").value = "The correct answer is 7!"
}

function clearResult() {
    document.querySelector("#result").value = "";
}

document.querySelector("#check-button").addEventListener("click",checkAnswer);
document.querySelector("#answer-button").addEventListener("click",showAnswer);
document.querySelector("#reset-button").addEventListener("click",clearResult);



