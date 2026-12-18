const quizForm = document.getElementById("quizForm");
const quizResults = document.getElementById("quizResults");
const answerReview = document.getElementById("answerReview");
const saveStatus = document.getElementById("saveStatus");
const attemptsKey = "compiloreQuizAttempts";

const multiSelectQuestions = ["q11", "q12", "q13"];

function validateMultiSelect(questionName) {
    const inputs = Array.from(
        document.querySelectorAll('input[name="' + questionName + '"]')
    );

    const hasSelection = inputs.some(input => input.checked);

    inputs[0].setCustomValidity(
        hasSelection ? "" : "Select at least one answer."
    );
}

multiSelectQuestions.forEach(function(questionName) {

    const inputs = document.querySelectorAll(
        'input[name="' + questionName + '"]'
    );

    inputs.forEach(input => {
        input.addEventListener("change", function() {
            validateMultiSelect(questionName);
        });
    });

    validateMultiSelect(questionName);

});

const correctAnswers = {
    q1: "B",
    q2: "B",
    q3: "B",
    q4: "A",
    q5: "B",
    q6: "C",
    q7: "A",
    q8: "B",
    q9: "B",
    q10: "B",
    q11: ["A", "C"],
    q12: ["A", "C"],
    q13: ["A", "C"],
    q14: "True",
    q15: "False"
};

const answerExplanations = {
    q1: "Multiplication is performed before addition. First, 4 * 2 equals 8. Then, 12 + 8 equals 20.",

    q2: "The modulus operator (%) returns the remainder after division. 23 divided by 6 has a remainder of 5.",

    q3: "The expression 8 < 12 is true. In C, a true relational expression evaluates to 1.",

    q4: "First, number -= 7 changes 20 to 13. Then, number *= 2 multiplies 13 by 2, giving 26.",

    q5: "Both conditions are true because 25 is greater than or equal to 18 and less than or equal to 30. Therefore, the logical AND expression evaluates to 1.",

    q6: "The logical NOT operator (!) reverses a condition's result. It changes true to false and false to true.",

    q7: "First, x /= 3 divides 15 by 3, giving 5. Then, x += 4 adds 4, giving 9.",

    q8: "The != operator checks whether two values are not equal. Since 10 and 5 are different, the expression evaluates to 1.",

    q9: "Both operands are integers, so C performs integer division. The result of 7 / 3 is 2, with the decimal portion discarded.",

    q10: "The right-hand expression 2 + 3 is evaluated first, giving 5. Then 6 is multiplied by 5, so result becomes 30.",

    q11: "10 > 5 and 4 <= 4 are both true. In C, true relational expressions evaluate to 1.",

    q12: "+= and %= are compound assignment operators. They assign the result of an arithmetic operation back to a variable.",

    q13: "With a equal to 10 and b equal to 4, a < b and a == b are both false. In C, false relational expressions evaluate to 0.",

    q14: "True. The logical OR operator (||) evaluates to 1 when at least one condition is true.",

    q15: "False. The == operator checks whether two values are equal. It does not assign a value. The assignment operator is =."
};

function getOptionText(questionName, value) {
    const input = document.querySelector(
        'input[name="' + questionName + '"][value="' + value + '"]'
    );

    const label = input && input.closest("label");

    return label
        ? label.textContent.replace(/^[A-D]\.\s*/, "").trim()
        : value;
}

function saveQuizAttempt(attempt) {
    try {
        const savedAttempts = localStorage.getItem(attemptsKey);
        const attempts = savedAttempts ? JSON.parse(savedAttempts) : [];

        if (!Array.isArray(attempts)) {
            throw new TypeError("Saved quiz attempts must be an array.");
        }

        attempts.unshift(attempt);

        localStorage.setItem(attemptsKey, JSON.stringify(attempts));

        return true;

    } catch (error) {
        console.error("Could not save the quiz attempt to history.", error);
        return false;
    }
}

function appendReviewText(parent, label, value) {
    const paragraph = document.createElement("p");
    const strong = document.createElement("strong");

    strong.textContent = label;
    paragraph.append(strong, " " + value);

    parent.appendChild(paragraph);
}

function renderAnswerReview(answers) {
    answerReview.replaceChildren();

    answers.forEach(function(answer, index) {

        const item = document.createElement("div");
        const heading = document.createElement("h3");
        const explanation = document.createElement("p");

        item.className = "quiz-review-item";

        heading.textContent = "Question " + (index + 1) + " - " +
            (answer.isCorrect ? "Correct" : "Incorrect");

        explanation.textContent = answerExplanations["q" + (index + 1)];

        item.appendChild(heading);

        appendReviewText(item, "Your Answer:", answer.selected);
        appendReviewText(item, "Correct Answer:", answer.correct);

        item.appendChild(explanation);

        answerReview.appendChild(item);

    });
}

quizForm.addEventListener("submit", function(event) {
    event.preventDefault();

    let score = 0;
    const answerDetails = [];

    Object.keys(correctAnswers).forEach(function(questionName) {

        const correctAnswer = correctAnswers[questionName];

        const selectedValues = Array.from(
            document.querySelectorAll(
                'input[name="' + questionName + '"]:checked'
            )
        ).map(input => input.value);

        const isMultipleSelect = Array.isArray(correctAnswer);

        const userAnswer = isMultipleSelect
            ? selectedValues
            : selectedValues[0] || "No answer";

        const isCorrect = isMultipleSelect
            ? userAnswer.length === correctAnswer.length &&
                correctAnswer.every(answer => userAnswer.includes(answer))
            : userAnswer === correctAnswer;

        if (isCorrect) {
            score++;
        }

        const question = document.querySelector(
            'input[name="' + questionName + '"]'
        ).closest(".quiz-question");

        const questionText = question.querySelector("h3").textContent.trim();

        const selectedText = isMultipleSelect
            ? userAnswer.map(value => getOptionText(questionName, value)).join(", ") || "No answer"
            : userAnswer === "No answer"
                ? userAnswer
                : getOptionText(questionName, userAnswer);

        const correctText = isMultipleSelect
            ? correctAnswer.map(value => getOptionText(questionName, value)).join(", ")
            : getOptionText(questionName, correctAnswer);

        answerDetails.push({
            question: questionText,
            selected: selectedText,
            correct: correctText,
            isCorrect: isCorrect
        });

    });

    const totalQuestions = Object.keys(correctAnswers).length;

    const percentage = Math.round((score / totalQuestions) * 100);

    document.getElementById("scoreText").textContent =
        "Your Score: " + score + " / " + totalQuestions;

    if (score === totalQuestions) {

        document.getElementById("resultMessage").textContent =
            "Perfect score! Excellent work!";

    } else if (percentage >= 75) {

        document.getElementById("resultMessage").textContent =
            "Great job! You have a good understanding of the lesson.";

    } else if (percentage >= 50) {

        document.getElementById("resultMessage").textContent =
            "Good effort! Review the explanations to strengthen your understanding.";

    } else {

        document.getElementById("resultMessage").textContent =
            "Keep practicing! Review Lesson 3 and try the quiz again.";

    }

    renderAnswerReview(answerDetails);

    const attemptSaved = saveQuizAttempt({

        id: "attempt-operators-" + Date.now(),

        quiz: "Operators in C",

        score: score + " / " + totalQuestions,

        percentage: percentage,

        result: percentage >= 75 ? "passed" : "failed",

        completed: new Date().toLocaleString(),

        quizUrl: "lesson-3-quiz.html",

        answers: answerDetails

    });

    saveStatus.textContent = attemptSaved
        ? ""
        : "Your score is shown, but this attempt could not be saved to quiz history.";

    quizForm.hidden = true;

    quizResults.hidden = false;

    quizResults.focus();

});

document.getElementById("retryQuiz").addEventListener("click", function() {

    quizForm.reset();

    multiSelectQuestions.forEach(function(questionName) {
        validateMultiSelect(questionName);
    });

    quizForm.hidden = false;

    quizResults.hidden = true;

    saveStatus.textContent = "";

    document.querySelector('input[name="q1"]').focus();

});