// Typing Animations AGAINN

const profileTitle = "CREATE YOUR PROFILE";
const welcomeText = "Choose how others see you!";

const titleElement = document.getElementById("profile-typing-title");
const cursorElement = document.getElementById("profile-typing-cursor");
const welcomeElement = document.getElementById("profile-welcome");

let titleIndex = 0;
let welcomeIndex = 0;

// Hides the cursor before animation starts
cursorElement.style.visibility = "hidden";

// Types the title
function typeProfileTitle() {

    if (titleIndex < profileTitle.length) {

        titleElement.textContent += profileTitle[titleIndex];
        titleIndex++;

        setTimeout(typeProfileTitle, 90);

    } else {

        cursorElement.style.visibility = "visible";

        // Startss welcome message
        setTimeout(typeWelcome, 250);
    }
}

// Types welcome message
function typeWelcome() {

    if (welcomeIndex < welcomeText.length) {

        welcomeElement.textContent += welcomeText[welcomeIndex];
        welcomeIndex++;

        setTimeout(typeWelcome, 45);
    }
}

// Starts the animations
window.addEventListener("DOMContentLoaded", () => {
    setTimeout(typeProfileTitle, 300);
});


// Avatar selection

const avatarOptions = document.querySelectorAll(".avatar-option");
const avatarInputs = document.querySelectorAll('input[name="avatar"]');

avatarInputs.forEach((input) => {

    input.addEventListener("change", function() {

        // Removes the previous selection
        avatarOptions.forEach((option) => {
            option.classList.remove("selected");
        });

        // Highlights the selected avatar
        this.closest(".avatar-option").classList.add("selected");

    });

});


// Profile Form Submission

const profileForm = document.getElementById("profile-form");

profileForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const displayName = document.getElementById("display-name").value.trim();
    const selectedAvatar = document.querySelector('input[name="avatar"]:checked');

    // Checks the display name
    if (displayName === "") {
        alert("Please enter a display name.");
        return;
    }

    // Checks avatar selection
    if (!selectedAvatar) {
        alert("Please select a profile avatar.");
        return;
    }

    // Saves profile information in browser storage
    const profile = {
        displayName: displayName,
        avatar: selectedAvatar.value
    };

    localStorage.setItem("compiloreProfile", JSON.stringify(profile));

    alert("Your profile has been set up successfully!");
    window.location.href = "dashboard.html";

});
