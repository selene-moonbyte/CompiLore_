
// EXERCISE ELEMENTS

const codeEditor = document.getElementById("codeEditor");
const programInput = document.getElementById("programInput");
const programOutput = document.getElementById("programOutput");

const runCodeButton = document.getElementById("runCode");
const submitExerciseButton = document.getElementById("submitExercise");
const clearCodeButton = document.getElementById("clearCode");

const exerciseSubmissionsKey = "compiloreExerciseSubmissions";

function saveExerciseSubmission(code) {
    try {
        const savedSubmissions = localStorage.getItem(exerciseSubmissionsKey);
        const submissions = savedSubmissions ? JSON.parse(savedSubmissions) : [];

        if (!Array.isArray(submissions)) {
            throw new TypeError("Saved exercise submissions must be an array.");
        }

        const submittedAt = new Date();
        const exerciseTitle = document.querySelector(".exercise-header h1").textContent.trim();
        const submissionId = "SUB-" + submittedAt.getTime() + "-" +
            Math.random().toString(36).slice(2, 8).toUpperCase();

        submissions.unshift({
            id: submissionId,
            exercise: exerciseTitle,
            language: "C",
            status: code.trim() ? "completed" : "incomplete",
            submittedAt: submittedAt.toISOString(),
            code: code,
            input: programInput.value,
            testsPassed: 0,
            testsFailed: 0,
            successful: false,
            compilerOutput: code.trim()
                ? "The C compiler is not connected yet. Compiler output is unavailable."
                : "No code was provided, so the compiler could not run."
        });

        localStorage.setItem(exerciseSubmissionsKey, JSON.stringify(submissions));
        return true;
    } catch (error) {
        console.error("Could not save the exercise submission to history.", error);
        return false;
    }
}


// Note: This is for displaying program outputs

function displayOutput(message) {
    programOutput.textContent = message;
}

// For functional run code button

runCodeButton.addEventListener("click", function () {

    const code = codeEditor.value.trim();

    if (code === "") {
        displayOutput("Please write your C code before running the program.");
        return;
    }

    displayOutput(
        "Your code is ready to run!\n\n" +
        "The C compiler is not connected yet.\n" +
        "Program execution will be available once the compiler backend is integrated."
    );

});


// Button for submitting your exercise

submitExerciseButton.addEventListener("click", function () {

    const code = codeEditor.value;
    const saved = saveExerciseSubmission(code);

    if (code.trim() === "") {
        displayOutput(
            "Please write your C code before submitting the exercise." +
            (saved ? "\n\nThis incomplete attempt was added to your submission history." :
                "\n\nThe attempt could not be saved to your submission history.")
        );
        return;
    }

    displayOutput(
        "Your code is ready for submission!\n\n" +
        "The exercise checking system is not connected yet.\n" +
        "Your answer cannot be evaluated at this time." +
        (saved ? "\n\nYour submission was added to submission history." :
            "\n\nYour submission could not be saved to submission history.")
    );

});


// Clear buttons

clearCodeButton.addEventListener("click", function () {

    const confirmClear = confirm(
        "Are you sure you want to clear your code, program input, and output?"
    );

    if (confirmClear) {

        codeEditor.value = "";
        programInput.value = "";

        displayOutput("Your program output will appear here...");

        codeEditor.focus();

    }

});


// Tab Key Support

codeEditor.addEventListener("keydown", function (event) {

    if (event.key === "Tab") {

        event.preventDefault();

        const start = codeEditor.selectionStart;
        const end = codeEditor.selectionEnd;

        const indentation = "    ";

        codeEditor.value =
            codeEditor.value.substring(0, start) +
            indentation +
            codeEditor.value.substring(end);

        codeEditor.selectionStart = start + indentation.length;
        codeEditor.selectionEnd = start + indentation.length;

    }

});
