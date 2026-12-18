const quizForm = document.getElementById("quizForm");
const quizResults = document.getElementById("quizResults");
const answerReview = document.getElementById("answerReview");
const saveStatus = document.getElementById("saveStatus");
const attemptsKey = "compiloreQuizAttempts";

const correctAnswers = {
    q1: "B",
    q2: "C",
    q3: "B",
    q4: "B",
    q5: "D",
    q6: "C",
    q7: "B",
    q8: "C",
    q9: "B",
    q10: "C",
    q11: "A",
    q12: "B",
    q13: "C",
    q14: "True",
    q15: "False"
};

const answerExplanations = {
    q1: "A variable is a named storage location in memory that holds data a program can use or change.",

    q2: "The float data type stores decimal or floating-point values such as 89.75.",

    q3: "Declaration introduces a variable and its data type. Initialization assigns its first value.",

    q4: "The second assignment changes age from 18 to 21, so its final value is 21.",

    q5: "The char data type is used to store a single character, such as 'A'.",

    q6: "%f is a format specifier commonly used to display floating-point values with printf().",

    q7: "The variable number contains 10. The %d format specifier displays its integer value.",

    q8: "A character variable uses the char data type, and a character value must be enclosed in single quotation marks.",

    q9: "Multiplication is performed before addition. First, 5 * 2 equals 10. Then, 15 + 10 equals 25.",

    q10: "The modulus operator (%) returns the remainder after division.",

    q11: "17 divided by 5 gives a remainder of 2. Therefore, 17 % 5 equals 2.",

    q12: "The equality operator (==) compares two values to check whether they are equal. A single = is used for assignment.",

    q13: "The += operator adds a value to the current variable. Therefore, x += 5 is equivalent to x = x + 5, giving 15.",

    q14: "True. The logical AND operator (&&) returns true only when both conditions are true.",

    q15: "False. The assignment operator (=) assigns a value, while the equality operator (==) compares two values."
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

        const userAnswer = selectedValues[0] || "No answer";

        const isCorrect = userAnswer === correctAnswer;

        if (isCorrect) {
            score++;
        }

        const question = document.querySelector(
            'input[name="' + questionName + '"]'
        ).closest(".quiz-question");

        const questionText = question.querySelector("h3").textContent.trim();

        const selectedText = userAnswer === "No answer"
            ? userAnswer
            : getOptionText(questionName, userAnswer);

        const correctText = getOptionText(questionName, correctAnswer);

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
            "Keep practicing! Review Lesson 2 and try the quiz again.";

    }

    renderAnswerReview(answerDetails);

    const attemptSaved = saveQuizAttempt({

        id: "attempt-variables-operators-" + Date.now(),

        quiz: "Variables, Data Types, and Operators in C",

        score: score + " / " + totalQuestions,

        percentage: percentage,

        result: percentage >= 75 ? "passed" : "failed",

        completed: new Date().toLocaleString(),

        quizUrl: "lesson-2-quiz.html",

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

    quizForm.hidden = false;

    quizResults.hidden = true;

    saveStatus.textContent = "";

    document.querySelector('input[name="q1"]').focus();

});