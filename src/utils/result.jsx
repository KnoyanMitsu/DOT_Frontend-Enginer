
const result = (correct_answers, userAnswers) => {
    let score = 0;
    correct_answers.forEach((answer, index) => {
        if (answer.correct_answer === userAnswers[index]) {
            score++;
        }
    });
    localStorage.setItem("score", score);
    localStorage.removeItem("answer");
    localStorage.removeItem("questions");
    localStorage.removeItem("timer");
    window.location.href = "/result";
}

export default result