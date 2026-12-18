const quizForm = document.getElementById("quizForm");
const quizResults = document.getElementById("quizResults");
const answerReview = document.getElementById("answerReview");
const saveStatus = document.getElementById("saveStatus");
const attemptsKey = "compiloreQuizAttempts";
const q8Inputs = Array.from(document.querySelectorAll('input[name="q8"]'));

function validateMultiSelect() {
    const hasSelection = q8Inputs.some(input => input.checked);
    q8Inputs[0].setCustomValidity(
        hasSelection ? "" : "Select at least one answer."
    );
}

q8Inputs.forEach(input => {
    input.addEventListener("change", validateMultiSelect);
});
validateMultiSelect();

const correctAnswers = {
    q1: "B",
    q2: "C",
    q3: "A",
    q4: "B",
    q5: "C",
    q6: "B",
    q7: "A",
    q8: ["A", "B", "D"],
    q9: "True",
    q10: "False",
    q11: "True"
};

const answerExplanations = {
    q1: "C is considered a middle-level language because it combines high-level programming features with low-level hardware and memory operations.",
    q2: "Pointers allow C programmers to access and manipulate memory addresses directly.",
    q3: "C made it possible to write much of UNIX in a portable language, allowing it to be adapted to different computer systems.",
    q4: "A compiler translates source code into machine code and identifies compilation errors.",
    q5: "C is efficient and provides low-level hardware access, making it useful for embedded systems.",
    q6: "return 0; indicates that the main function has completed successfully.",
    q7: "Source code is the human-readable program written by programmers. Machine code contains instructions that a processor can execute.",
    q8: "C supports functions, is commonly used in operating systems, and provides pointers for memory access. It also supports arrays.",
    q9: "True. A compiler checks the source code and can report syntax errors before successful execution.",
    q10: "False. C is also used in embedded systems, operating systems, and hardware-related applications.",
    q11: "True. printf() is a standard C library function used to display formatted output."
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
        const userAnswer = Array.isArray(correctAnswer)
            ? selectedValues
            : selectedValues[0] || "No answer";
        const isCorrect = Array.isArray(correctAnswer)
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
        const selectedText = Array.isArray(userAnswer)
            ? userAnswer.map(value => getOptionText(questionName, value)).join(", ") || "No answer"
            : userAnswer === "No answer"
                ? userAnswer
                : getOptionText(questionName, userAnswer);
        const correctText = Array.isArray(correctAnswer)
            ? correctAnswer.map(value => getOptionText(questionName, value)).join(", ")
            : getOptionText(questionName, correctAnswer);

        answerDetails.push({
            question: questionText,
            selected: selectedText,
            correct: correctText,
            isCorrect: isCorrect
        });
    });

    const percentage = Math.round((score / Object.keys(correctAnswers).length) * 100);

    document.getElementById("scoreText").textContent =
        "Your Score: " + score + " / " + Object.keys(correctAnswers).length;

    if (score === Object.keys(correctAnswers).length) {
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
            "Keep practicing! Review Lesson 1 and try the quiz again.";
    }

    renderAnswerReview(answerDetails);

    const attemptSaved = saveQuizAttempt({
        id: "attempt-introduction-" + Date.now(),
        quiz: "Introduction to C",
        score: score + " / " + Object.keys(correctAnswers).length,
        percentage: percentage,
        result: percentage >= 75 ? "passed" : "failed",
        completed: new Date().toLocaleString(),
        quizUrl: "lesson-1-quiz.html",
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
