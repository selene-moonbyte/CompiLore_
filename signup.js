
// Typing Animation for Title again

const signupTitle = "CREATE ACCOUNT";
const welcomeText = "Welcome, new adventurer!";

const titleElement = document.getElementById("signup-typing-title");
const cursorElement = document.getElementById("signup-typing-cursor");
const welcomeElement = document.getElementById("signup-welcome");

let titleIndex = 0;
let welcomeIndex = 0;

// Hides the cursor before the animation starts typing
cursorElement.style.visibility = "hidden";

// Types the title
function typeSignupTitle() {

    if (titleIndex < signupTitle.length) {

        titleElement.textContent += signupTitle[titleIndex];
        titleIndex++;

        setTimeout(typeSignupTitle, 90);

    } else {

        cursorElement.style.visibility = "visible";

        // Start welcome message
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

// Starts the Animations
window.addEventListener("DOMContentLoaded", () => {
    setTimeout(typeSignupTitle, 300);
});


// Form Validation

const signupForm = document.getElementById("signup-form");

signupForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirm-password").value;

    // Checks if the passwords match
    if (password !== confirmPassword) {

        alert("Passwords do not match. Please try again.");
        return;
    }

    // Gets the account information
    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();

    // Saves the account information
    const account = {
        username: username,
        email: email
    };

    localStorage.setItem("compiloreAccount", JSON.stringify(account));

    // Proceeds to the Profile Setup
    window.location.href = "profile-setup.html";

});
