/* READ: For User XP Points */

// This is the sample XP value for now
let currentXP = 0;

// Ex: XP required to reach the next level
const xpNeeded = 100;


// Displays XP and updates the progress
function updateXP() {

    const currentXPElement = document.getElementById("current-xp");
    const xpPercentage = document.getElementById("xp-percentage");
    const xpRemaining = document.getElementById("xp-remaining");
    const xpProgressFill = document.getElementById("xp-progress-fill");

    // Calculate XP progress percentage
    const percentage = Math.min((currentXP / xpNeeded) * 100, 100);

    // Calculate remaining XP
    const remaining = Math.max(xpNeeded - currentXP, 0);

    // Update dashboard elements
    currentXPElement.textContent = currentXP;
    xpPercentage.textContent = percentage + "%";
    xpRemaining.textContent = remaining;

    // Update progress bar
    xpProgressFill.style.width = percentage + "%";

}


// Runs the XP update function
updateXP();


/* READ: For Learning Streak and Completed Lessons */

function getStoredNumber(key) {

    const savedValue = localStorage.getItem(key);
    const parsedValue = savedValue ? Number.parseInt(savedValue, 10) : 0;

    return Number.isFinite(parsedValue) && parsedValue >= 0 ? parsedValue : 0;

}

const learningStreak = getStoredNumber("compiloreLearningStreak");
const completedLessons = getStoredNumber("compiloreCompletedLessons");

document.getElementById("learning-streak").textContent = learningStreak;
document.getElementById("completed-lessons").textContent = completedLessons;


/* Log Out */

const logoutButton = document.querySelector(".logout-link");

logoutButton.addEventListener("click", function(event) {

    // Asks for the confirmation
    const confirmLogout = confirm("Are you sure you want to log out?");

    if (!confirmLogout) {

        // Prevents the navigation if cancelled
        event.preventDefault();

    }

});
