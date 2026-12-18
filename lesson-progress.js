const lastStartedLessonKey = "compiloreLastStartedLesson";

const availableLessons = {
    "lesson-1.html": {
        id: "lesson-1",
        title: "Introduction to C Programming",
        description: "Discover the basics of C and write your very first program.",
        icon: "assets/icons/COMPILORE_IntroToC%20Icon.png"
    },
    "lesson-2.html": {
        id: "lesson-2",
        title: "Variables and Data Types",
        description: "Learn how to store information using variables and understand the basic data types in C.",
        icon: "assets/icons/COMPILORE_Lesson%202%20Icon.png"
    },
    "lesson-3.html": {
        id: "lesson-3",
        title: "Operators",
        description: "Discover how operators are used to perform calculations and work with values in C.",
        icon: "assets/icons/COMPILORE_Lesson%203%20Icon.png"
    }
};

function getLessonFromUrl(url) {
    const fileName = url.pathname.split("/").pop();
    return availableLessons[fileName] || null;
}

function rememberLesson(lesson) {
    if (lesson) {
        localStorage.setItem(lastStartedLessonKey, lesson.id);
    }
}

document.addEventListener("click", function(event) {
    const lessonLink = event.target.closest('a[href$=".html"]');

    if (!lessonLink) {
        return;
    }

    rememberLesson(getLessonFromUrl(new URL(lessonLink.href, window.location.href)));
});

const currentLesson = getLessonFromUrl(new URL(window.location.href));
rememberLesson(currentLesson);

const continueLink = document.getElementById("continue-lesson-link");

if (continueLink) {
    const savedLessonId = localStorage.getItem(lastStartedLessonKey);
    const savedLesson = Object.values(availableLessons).find(function(lesson) {
        return lesson.id === savedLessonId;
    });
    const lesson = savedLesson || availableLessons["lesson-1.html"];
    const lessonFile = Object.keys(availableLessons).find(function(fileName) {
        return availableLessons[fileName].id === lesson.id;
    });

    continueLink.href = lessonFile;
    document.getElementById("continue-lesson-icon").src = lesson.icon;
    document.getElementById("continue-lesson-icon").alt = lesson.title + " icon";
    document.getElementById("continue-lesson-title").textContent = lesson.title;
    document.getElementById("continue-lesson-description").textContent = lesson.description;
    document.getElementById("continue-lesson-category").textContent = "C PROGRAMMING • BEGINNER";
}
