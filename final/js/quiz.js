// Quick quiz: clicking an answer shows whether it's right.

var quizOptions = document.querySelectorAll(".quiz-option");
var quizResult = document.querySelector(".quiz-result");

quizOptions.forEach(function (option) {
  option.addEventListener("click", function () {
    if (option.dataset.correct === "yes") {
      option.classList.add("correct");
      quizResult.textContent = "Yes! Neon pothos has bright lime-green leaves with no marbling at all.";
    } else {
      option.classList.add("wrong");
      quizResult.textContent = "Not quite, try another one!";
    }
  });
});