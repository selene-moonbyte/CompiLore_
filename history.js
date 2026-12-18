const attemptsKey = "compiloreQuizAttempts";

function getAttempts() {
    const savedAttempts = localStorage.getItem(attemptsKey);

    if (!savedAttempts) {
        return [];
    }

    try {
        const parsedAttempts = JSON.parse(savedAttempts);
        if (!Array.isArray(parsedAttempts)) {
            throw new TypeError("Saved quiz attempts must be an array.");
        }
        return parsedAttempts;
    } catch (error) {
        console.error("Could not read saved quiz attempts.", error);
        return [];
    }
}

function createAttemptRow(attempt) {
    const row = document.createElement("tr");
    const resultClass = attempt.result === "passed" ? "passed" : "failed";
    const actionText = attempt.result === "passed" ? "Review Answers" : "Retake";
    const action = attempt.result === "passed"
        ? `<button class="history-action" type="button" data-review="${attempt.id}">${actionText}</button>`
        : `<a class="history-action" href="${attempt.quizUrl}">${actionText}</a>`;

    row.innerHTML = `
        <td><span class="history-quiz-name">${attempt.quiz}</span></td>
        <td><span class="history-score">${attempt.score}</span></td>
        <td>${attempt.percentage}%</td>
        <td><span class="history-result ${resultClass}">${attempt.result}</span></td>
        <td>${attempt.completed}</td>
        <td>${action}</td>
    `;

    return row;
}

function renderHistory() {
    const tableBody = document.getElementById("history-table-body");
    const quizAttempts = getAttempts();

    tableBody.replaceChildren();

    if (quizAttempts.length === 0) {
        const emptyRow = document.createElement("tr");
        emptyRow.innerHTML = '<td class="history-empty" colspan="6">No quiz attempts yet.</td>';
        tableBody.appendChild(emptyRow);
        return;
    }

    quizAttempts.forEach(function(attempt) {
        tableBody.appendChild(createAttemptRow(attempt));
    });
}

function getExerciseSubmissions() {
    const savedSubmissions = localStorage.getItem("compiloreExerciseSubmissions");

    if (!savedSubmissions) {
        return [];
    }

    try {
        const parsedSubmissions = JSON.parse(savedSubmissions);
        if (!Array.isArray(parsedSubmissions)) {
            throw new TypeError("Saved exercise submissions must be an array.");
        }
        return parsedSubmissions;
    } catch (error) {
        console.error("Could not read saved exercise submissions.", error);
        return [];
    }
}

function createSubmissionRow(submission) {
    const row = document.createElement("tr");
    const values = [
        submission.id,
        submission.exercise,
        submission.language
    ];

    values.forEach(function(value, index) {
        const cell = document.createElement("td");
        if (index === 0 || index === 1) {
            const text = document.createElement("span");
            text.className = index === 0 ? "submission-id" : "history-quiz-name";
            text.textContent = value;
            cell.appendChild(text);
        } else {
            cell.textContent = value;
        }
        row.appendChild(cell);
    });

    const statusCell = document.createElement("td");
    const status = document.createElement("span");
    status.className = "submission-status " + submission.status;
    status.textContent = submission.status;
    statusCell.appendChild(status);
    row.appendChild(statusCell);

    const dateCell = document.createElement("td");
    const submittedAt = new Date(submission.submittedAt);
    dateCell.textContent = Number.isNaN(submittedAt.getTime())
        ? "Date unavailable"
        : submittedAt.toLocaleString();
    row.appendChild(dateCell);

    const actionCell = document.createElement("td");
    const viewLink = document.createElement("a");
    viewLink.className = "history-action";
    viewLink.href = "submission-details.html?id=" + encodeURIComponent(submission.id);
    viewLink.textContent = "View";
    actionCell.appendChild(viewLink);
    row.appendChild(actionCell);

    return row;
}

function renderSubmissionHistory() {
    const tableBody = document.getElementById("submission-history-table-body");
    const submissions = getExerciseSubmissions();
    tableBody.replaceChildren();

    if (submissions.length === 0) {
        const emptyRow = document.createElement("tr");
        emptyRow.innerHTML = '<td class="history-empty" colspan="6">No exercise submissions yet.</td>';
        tableBody.appendChild(emptyRow);
        return;
    }

    submissions.forEach(function(submission) {
        if (!submission || typeof submission.id !== "string" ||
            typeof submission.exercise !== "string" ||
            typeof submission.language !== "string" ||
            !["completed", "incomplete"].includes(submission.status) ||
            typeof submission.submittedAt !== "string") {
            console.error("Skipped an invalid saved exercise submission.", submission);
            return;
        }
        tableBody.appendChild(createSubmissionRow(submission));
    });
}

const answerModal = document.getElementById("answer-history-modal");
const answerModalTitle = document.getElementById("answer-history-title");
const answerModalBody = document.getElementById("answer-history-body");
const pixelCursor = document.querySelector(".pixel-cursor");

function openHistoryModal(modal) {
    if (pixelCursor) {
        modal.appendChild(pixelCursor);
    }
    modal.showModal();
}

function closeHistoryModal(modal) {
    modal.close();
}

document.getElementById("history-table-body").addEventListener("click", function(event) {
    const reviewButton = event.target.closest("[data-review]");

    if (!reviewButton) {
        return;
    }

    const attempt = getAttempts().find(function(item) {
        return item.id === reviewButton.dataset.review;
    });

    if (!attempt) {
        return;
    }

    answerModalTitle.textContent = attempt.quiz + " - Answer History";
    answerModalBody.innerHTML = `
        <p class="answer-history-summary"><strong>Score:</strong> ${attempt.score} (${attempt.percentage}%)</p>
        <p class="answer-history-summary"><strong>Completed:</strong> ${attempt.completed}</p>
        <div class="answer-history-list"></div>
    `;

    const answerList = answerModalBody.querySelector(".answer-history-list");

    if (Array.isArray(attempt.answers) && attempt.answers.length > 0) {
        attempt.answers.forEach(function(answer) {
            const item = document.createElement("div");
            item.className = "answer-history-item " + (answer.isCorrect ? "correct" : "incorrect");
            item.innerHTML = `
                <strong>${answer.question}</strong>
                <span>Your answer: ${answer.selected}</span>
                ${answer.isCorrect ? "" : `<span>Correct answer: ${answer.correct}</span>`}
            `;
            answerList.appendChild(item);
        });
    } else {
        answerList.innerHTML = '<p style="color: var(--color-mist);">No answer details were saved for this attempt.</p>';
    }

    openHistoryModal(answerModal);
});

document.querySelectorAll(".history-modal-close").forEach(function(button) {
    button.addEventListener("click", function() {
        closeHistoryModal(button.closest("dialog"));
    });
});

answerModal.addEventListener("click", function(event) {
    if (event.target === answerModal) {
        closeHistoryModal(answerModal);
    }
});

answerModal.addEventListener("close", function() {
    if (pixelCursor) {
        document.body.appendChild(pixelCursor);
    }
});

renderHistory();
renderSubmissionHistory();
