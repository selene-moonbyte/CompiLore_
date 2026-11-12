const title = "HOW IT WORKS";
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

window.addEventListener("DOMContentLoaded", () => {
    setTimeout(typeTitle, 500);
});

const howRevealElements = document.querySelectorAll(
    ".how-section, .journey-card, .progress-card"
);

if ("IntersectionObserver" in window) {
    document.body.classList.add("scroll-effects-enabled");

    const howObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    howRevealElements.forEach((element) => {
        element.classList.add("scroll-reveal");
        howObserver.observe(element);
    });
}
