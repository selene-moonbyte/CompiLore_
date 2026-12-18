/* LOAD SAVED PROFILE INFORMATION */

// Get saved information
const profileData = JSON.parse(localStorage.getItem("compiloreProfile")) || {};
const savedAccount = JSON.parse(localStorage.getItem("compiloreAccount")) || {};

// Avatar file paths
const avatarImages = {
    wizard: "assets\\avatars\\COMPILORE_Wizard.png",
    dragon: "assets\\avatars\\COMPILORE_Dragon.png",
    elf: "assets\\avatars\\COMPILORE_Elf.png",
    witch: "assets\\avatars\\COMPILORE_Witch.png",
    fairy: "assets\\avatars\\COMPILORE_Fairy.png",
    goblin: "assets\\avatars\\COMPILORE_Goblin.png"
};

// Current profile values
const originalProfile = {
    displayName: profileData.displayName || "Adventurer",
    avatar: profileData.avatar || "witch"
};

const originalAccount = {
    username: savedAccount.username || "",
    email: savedAccount.email || ""
};


// Profile Elements
const profileAvatar = document.getElementById("edit-profile-avatar");
const profileName = document.getElementById("edit-profile-name");
const profileUsername = document.getElementById("edit-profile-username");

const sidebarAvatar = document.getElementById("dashboard-avatar");
const sidebarName = document.getElementById("profile-display-name");

const displayNameInput = document.getElementById("edit-display-name");
const usernameInput = document.getElementById("edit-username");
const emailInput = document.getElementById("edit-email");

const avatarInputs = document.querySelectorAll('input[name="edit-avatar"]');
const avatarOptions = document.querySelectorAll(".edit-avatar-option");

const profileForm = document.getElementById("profile-edit-form");


// Display Current Information
function displayProfile() {

    profileAvatar.src = avatarImages[originalProfile.avatar] || avatarImages.witch;
    profileAvatar.alt = originalProfile.avatar + " avatar";

    profileName.textContent = originalProfile.displayName;
    profileUsername.textContent = "@" + (originalAccount.username || "username");

    sidebarAvatar.src = avatarImages[originalProfile.avatar] || avatarImages.witch;
    sidebarName.textContent = originalProfile.displayName;

}


// Fill Form Fields
function loadProfileForm() {

    displayNameInput.value = originalProfile.displayName;
    usernameInput.value = originalAccount.username;
    emailInput.value = originalAccount.email;

    // Select current avatar
    avatarInputs.forEach((input) => {

        input.checked = input.value === originalProfile.avatar;

        input.closest(".edit-avatar-option").classList.toggle(
            "selected",
            input.checked
        );

    });

}


// Initial Display
displayProfile();
loadProfileForm();


/* AVATAR SELECTION */

avatarInputs.forEach((input) => {

    input.addEventListener("change", function() {

        // Remove previous selection
        avatarOptions.forEach((option) => {
            option.classList.remove("selected");
        });

        // Highlight selected avatar
        this.closest(".edit-avatar-option").classList.add("selected");

        // Update avatar preview
        profileAvatar.src = avatarImages[this.value];
        profileAvatar.alt = this.value + " avatar";

        sidebarAvatar.src = avatarImages[this.value];

    });

});


/* DISPLAY NAME PREVIEW */

displayNameInput.addEventListener("input", function() {

    const newName = this.value.trim() || "Adventurer";

    profileName.textContent = newName;
    sidebarName.textContent = newName;

});


/* USERNAME PREVIEW */

usernameInput.addEventListener("input", function() {

    profileUsername.textContent = "@" + (this.value.trim() || "username");

});


/* CHANGE PASSWORD */

const changePasswordButton = document.getElementById("change-password-btn");
const passwordFields = document.getElementById("password-edit-fields");

changePasswordButton.addEventListener("click", function() {

    const isHidden = passwordFields.hidden;

    passwordFields.hidden = !isHidden;

    this.textContent = isHidden ? "CANCEL PASSWORD CHANGE" : "CHANGE PASSWORD";

});


/* SAVE PROFILE CHANGES */

profileForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const newDisplayName = displayNameInput.value.trim();
    const newUsername = usernameInput.value.trim();
    const newEmail = emailInput.value.trim();

    const selectedAvatar = document.querySelector(
        'input[name="edit-avatar"]:checked'
    );

    const newPassword = document.getElementById("new-password").value;
    const confirmNewPassword = document.getElementById("confirm-new-password").value;


    // Validate Display Name
    if (newDisplayName === "") {
        alert("Please enter a display name.");
        return;
    }

    // Validate Username
    if (newUsername === "") {
        alert("Please enter a username.");
        return;
    }

    // Validate Email
    if (newEmail === "") {
        alert("Please enter an email address.");
        return;
    }

    // Validate Avatar
    if (!selectedAvatar) {
        alert("Please select an avatar.");
        return;
    }

    // Validate Password Fields
    if (newPassword !== "" || confirmNewPassword !== "") {

        if (newPassword.length < 8) {
            alert("Your new password must contain at least 8 characters.");
            return;
        }

        if (newPassword !== confirmNewPassword) {
            alert("Your new passwords do not match.");
            return;
        }

    }


    // Save Updated Profile
    const updatedProfile = {
        ...profileData,
        displayName: newDisplayName,
        avatar: selectedAvatar.value
    };

    const updatedAccount = {
        ...savedAccount,
        username: newUsername,
        email: newEmail
    };

    localStorage.setItem("compiloreProfile", JSON.stringify(updatedProfile));
    localStorage.setItem("compiloreAccount", JSON.stringify(updatedAccount));


    // Update Original Values
    originalProfile.displayName = newDisplayName;
    originalProfile.avatar = selectedAvatar.value;

    originalAccount.username = newUsername;
    originalAccount.email = newEmail;


    // Clear Password Fields
    document.getElementById("new-password").value = "";
    document.getElementById("confirm-new-password").value = "";

    passwordFields.hidden = true;
    changePasswordButton.textContent = "CHANGE PASSWORD";


    // Refresh Profile Display
    displayProfile();
    loadProfileForm();

    if (newPassword !== "") {
        alert("Profile updated successfully! Password changes are not available yet.");
    } else {
        alert("Your profile has been updated successfully!");
    }

});


/* CANCEL CHANGES */

document.getElementById("cancel-profile-edit").addEventListener("click", function() {

    // Restore original information
    loadProfileForm();
    displayProfile();

    // Clear password fields
    document.getElementById("new-password").value = "";
    document.getElementById("confirm-new-password").value = "";

    // Hide password fields
    passwordFields.hidden = true;
    changePasswordButton.textContent = "CHANGE PASSWORD";

});
