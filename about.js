// Typing Animation for ABOUT US_

const title = "ABOUT US";
const typingElement = document.getElementById("typing-title");
const cursorElement = document.getElementById("typing-cursor");

let index = 0;

// Note: Hide the cursor until the title starts typing
cursorElement.style.visibility = "hidden";

function typeTitle() {

    if (index < title.length) {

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

const aboutRevealElements = document.querySelectorAll(".about-section");

if ("IntersectionObserver" in window) {
    document.body.classList.add("scroll-effects-enabled");

    const aboutObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    aboutRevealElements.forEach((section) => {
        section.classList.add("scroll-reveal");
        aboutObserver.observe(section);
    });
}
