// READ: Our custom pixel cursor!

const cursor = document.querySelector(".pixel-cursor");

if (cursor) {
    document.addEventListener("mousemove", (e) => {
        cursor.style.left = e.clientX + "px";
        cursor.style.top = e.clientY + "px";
    });
}

// Note: For saving user's profile
const savedProfile = localStorage.getItem("compiloreProfile");
let userProfile = null;

if (savedProfile) {
    try {
        userProfile = JSON.parse(savedProfile);
    } catch (error) {
        console.error("Could not read the saved CompiLore profile.", error);
    }
}

if (userProfile && typeof userProfile === "object") {
    if (typeof userProfile.displayName === "string") {
        document.querySelectorAll("#profile-display-name, #dashboard-name").forEach((element) => {
            element.textContent = userProfile.displayName;
        });

        const displayNameInput = document.getElementById("display-name");
        if (displayNameInput) {
            displayNameInput.value = userProfile.displayName;
        }
    }

    // Note: To connect avatars in other pages
    const validAvatars = ["wizard", "dragon", "elf", "witch", "fairy", "goblin"];
    if (validAvatars.includes(userProfile.avatar)) {
        const avatarImage = document.getElementById("dashboard-avatar");
        if (avatarImage) {
            const avatarName = userProfile.avatar.charAt(0).toUpperCase() + userProfile.avatar.slice(1);
            avatarImage.src = `assets/avatars/COMPILORE_${avatarName}.png`;
        }

        const avatarInput = document.querySelector(`input[name="avatar"][value="${userProfile.avatar}"]`);
        if (avatarInput) {
            avatarInput.checked = true;
            avatarInput.closest(".avatar-option").classList.add("selected");
        }
    }
}