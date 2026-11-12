// Note: Typing animaton like the title in landing page

const title = "MEET THE TEAM";
const typingElement = document.getElementById("typing-title");
const cursorElement = document.getElementById("typing-cursor");

let index = 0;

cursorElement.style.visibility = "hidden";

function typeTitle() {
    if (index < title.length) {
        typingElement.textContent += title[index];
        index++;

        setTimeout(typeTitle, 150);
    } else {
        cursorElement.style.visibility = "visible";
    }
}


// Card enters animation

const teamCards = document.querySelectorAll(".team-card");

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.2
});

teamCards.forEach((card) => {
    observer.observe(card);
});


// This stars the title animation

window.addEventListener("DOMContentLoaded", () => {
    setTimeout(typeTitle, 500);
});
