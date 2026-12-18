
// EXERCISE ELEMENTS

const codeEditor = document.getElementById("codeEditor");
const programInput = document.getElementById("programInput");
const programOutput = document.getElementById("programOutput");

const runCodeButton = document.getElementById("runCode");
const submitExerciseButton = document.getElementById("submitExercise");
const clearCodeButton = document.getElementById("clearCode");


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

    const code = codeEditor.value.trim();

    if (code === "") {
        displayOutput("Please write your C code before submitting the exercise.");
        return;
    }

    displayOutput(
        "Your code is ready for submission!\n\n" +
        "The exercise checking system is not connected yet.\n" +
        "Your answer cannot be evaluated at this time."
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
