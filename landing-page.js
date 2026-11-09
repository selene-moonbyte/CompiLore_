// READ: Typing Animation for COMPILORE_

const title = "COMPILORE_";
const typingElement = document.getElementById("typing-title");
const cursorElement = document.getElementById("typing-cursor");

let index = 0;

// Note: Hide the cursor until the title starts typing
cursorElement.style.visibility = "hidden";

function typeTitle() {

    if (index < title.length - 1) {

        typingElement.textContent += title[index];

        index++;

        setTimeout(typeTitle, 150);

    } else {

        // Note: Display the underscore after the title
        cursorElement.style.visibility = "visible";
    }
}

// Note: This starts typing when the page loads
window.addEventListener("DOMContentLoaded", () => {
    setTimeout(typeTitle, 500);
});