// For Typing Animations on Title

const loginTitle = "LOGIN";
const welcomeText = "Welcome back, adventurer!";

const titleElement = document.getElementById("login-typing-title");
const cursorElement = document.getElementById("login-typing-cursor");
const welcomeElement = document.getElementById("login-welcome");

let titleIndex = 0;
let welcomeIndex = 0;

// Hides cursor before the animation starts
cursorElement.style.visibility = "hidden";

// Types the Login Title
function typeLoginTitle() {

    if (titleIndex < loginTitle.length) {
        titleElement.textContent += loginTitle[titleIndex];
        titleIndex++;

        setTimeout(typeLoginTitle, 90);

    } else {
        cursorElement.style.visibility = "visible";

        // Start welcome message after title
        setTimeout(typeWelcome, 250);
    }
}

// Types the Welcome Message
function typeWelcome() {

    if (welcomeIndex < welcomeText.length) {
        welcomeElement.textContent += welcomeText[welcomeIndex];
        welcomeIndex++;

        setTimeout(typeWelcome, 45);
    }
}

// Starts the Title Animations 
window.addEventListener("DOMContentLoaded", () => {
    setTimeout(typeLoginTitle, 300);
});
