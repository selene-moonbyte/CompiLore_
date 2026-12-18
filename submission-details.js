const detailError = document.getElementById("submission-detail-error");

function showSubmissionError(message) {
    detailError.textContent = message;
    detailError.hidden = false;
}

function setSubmissionText(id, value) {
    document.getElementById(id).textContent = value;
}

function renderSubmissionDetails() {
    const submissionId = new URLSearchParams(window.location.search).get("id");

    if (!submissionId) {
        showSubmissionError("No submission was selected. Return to submission history and choose a record.");
        return;
    }

    let submissions;
    try {
        const savedSubmissions = localStorage.getItem("compiloreExerciseSubmissions");
        submissions = savedSubmissions ? JSON.parse(savedSubmissions) : [];
        if (!Array.isArray(submissions)) {
            throw new TypeError("Saved exercise submissions must be an array.");
        }
    } catch (error) {
        console.error("Could not read saved exercise submissions.", error);
        showSubmissionError("Submission details could not be loaded from local storage.");
        return;
    }

    const submission = submissions.find(function(item) {
        return item && item.id === submissionId;
    });

    if (!submission) {
        showSubmissionError("This submission could not be found. It may have been removed from submission history.");
        return;
    }

    if (typeof submission.exercise !== "string" ||
        typeof submission.language !== "string" ||
        !["completed", "incomplete"].includes(submission.status) ||
        typeof submission.submittedAt !== "string") {
        showSubmissionError("This submission record is incomplete or invalid.");
        console.error("Invalid exercise submission details.", submission);
        return;
    }

    const submittedAt = new Date(submission.submittedAt);
    setSubmissionText("submission-page-title", submission.exercise);
    setSubmissionText("submission-id", submission.id);
    setSubmissionText("submission-exercise", submission.exercise);
    setSubmissionText("submission-language", submission.language);
    setSubmissionText("submission-date", Number.isNaN(submittedAt.getTime())
        ? "Date unavailable"
        : submittedAt.toLocaleString());

    const status = document.getElementById("submission-status");
    status.textContent = submission.status;
    status.classList.add(submission.status);

    setSubmissionText("submission-code", submission.code || "No code was provided.");
    setSubmissionText("tests-passed", Number.isInteger(submission.testsPassed) ? submission.testsPassed : "0");
    setSubmissionText("tests-failed", Number.isInteger(submission.testsFailed) ? submission.testsFailed : "0");
    setSubmissionText("submission-successful", submission.successful === true ? "Yes" : "No");
    setSubmissionText(
        "compiler-output",
        typeof submission.compilerOutput === "string"
            ? submission.compilerOutput
            : "Compiler results are unavailable for this submission."
    );
}

renderSubmissionDetails();
