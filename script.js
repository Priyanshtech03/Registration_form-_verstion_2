// ===================================================
// Registration Form
// Part 1 - Variables & Profile Upload
// ===================================================

// ===============================
// Form Elements
// ===============================

const form = document.getElementById("registerForm");

const fullname = document.getElementById("fullname");

const username = document.getElementById("username");

const email = document.getElementById("email");

const phone = document.getElementById("phone");

const password = document.getElementById("password");

const togglePassword = document.getElementById("togglePassword");

const strengthBar = document.getElementById("strengthBar");

const profileImage = document.getElementById("profileImage");

const preview = document.getElementById("preview");

const userMessage = document.getElementById("userMessage");

const loader = document.getElementById("loader");

const popup = document.getElementById("successPopup");

const closePopup = document.getElementById("closePopup");

// ===============================
// Profile Image Preview
// ===============================

profileImage.addEventListener("change", function () {

    const file = this.files[0];

    if (!file) {

        return;

    }

    preview.src = URL.createObjectURL(file);

});

// ===============================
// Image Hover Effect
// ===============================

preview.addEventListener("mouseenter", function () {

    preview.style.transform = "scale(1.08)";

});

preview.addEventListener("mouseleave", function () {

    preview.style.transform = "scale(1)";

});
// ===================================================
// Part 2 - Password Toggle & Strength Checker
// ===================================================

// ===============================
// Show / Hide Password
// ===============================

togglePassword.addEventListener("click", function () {

    if (password.type === "password") {

        password.type = "text";

        togglePassword.innerHTML =
            '<i class="fa-solid fa-eye-slash"></i>';

    }

    else {

        password.type = "password";

        togglePassword.innerHTML =
            '<i class="fa-solid fa-eye"></i>';

    }

});

// ===============================
// Password Strength Checker
// ===============================

password.addEventListener("input", function () {

    const value = password.value;

    let strength = 0;

    // Minimum Length
    if (value.length >= 8) {

        strength++;

    }

    // Uppercase Letter
    if (/[A-Z]/.test(value)) {

        strength++;

    }

    // Lowercase Letter
    if (/[a-z]/.test(value)) {

        strength++;

    }

    // Number
    if (/[0-9]/.test(value)) {

        strength++;

    }

    // Special Character
    if (/[!@#$%^&*(),.?":{}|<>]/.test(value)) {

        strength++;

    }

    switch (strength) {

        case 1:

            strengthBar.style.width = "20%";

            strengthBar.style.background = "#ef4444";

            break;

        case 2:

            strengthBar.style.width = "40%";

            strengthBar.style.background = "#f97316";

            break;

        case 3:

            strengthBar.style.width = "60%";

            strengthBar.style.background = "#eab308";

            break;

        case 4:

            strengthBar.style.width = "80%";

            strengthBar.style.background = "#22c55e";

            break;

        case 5:

            strengthBar.style.width = "100%";

            strengthBar.style.background = "#00d084";

            break;

        default:

            strengthBar.style.width = "0%";

            strengthBar.style.background = "#ef4444";

    }

});
// ===================================================
// Part 3 - Username & Phone Validation
// ===================================================

// ===============================
// Reserved Usernames
// ===============================

const reservedNames = [

    "admin",

    "root",

    "test",

    "guest",

    "user"

];

// ===============================
// Username Validation
// ===============================

username.addEventListener("input", function () {

    const value = username.value.trim().toLowerCase();

    // Empty Field

    if (value === "") {

        userMessage.innerHTML = "";

        return;

    }

    // Minimum Length

    if (value.length < 4) {

        userMessage.style.color = "#facc15";

        userMessage.innerHTML =

            "Username must contain at least 4 characters.";

    }

    // Reserved Username

    else if (reservedNames.includes(value)) {

        userMessage.style.color = "#ef4444";

        userMessage.innerHTML =

            "✖ Username is already taken.";

    }

    // Valid Username

    else {

        userMessage.style.color = "#22c55e";

        userMessage.innerHTML =

            "✔ Username Available";

    }

});

// ===============================
// Phone Number Validation
// ===============================

phone.addEventListener("input", function () {

    // Allow Numbers Only

    this.value = this.value.replace(/[^0-9]/g, "");

    // Maximum 10 Digits

    if (this.value.length > 10) {

        this.value = this.value.slice(0, 10);

    }

});

// ===============================
// Email Validation
// ===============================

email.addEventListener("input", function () {

    const emailPattern =

        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (

        this.value === "" ||

        emailPattern.test(this.value)

    ) {

        this.style.borderColor = "";

    }

    else {

        this.style.borderColor = "#ef4444";

    }

});

// ===============================
// Full Name Validation
// ===============================

fullname.addEventListener("input", function () {

    // Allow Letters & Spaces Only

    this.value = this.value.replace(

        /[^a-zA-Z\s]/g,

        ""

    );

});
// ===================================================
// Part 4 - Form Submit, Loader & Success Popup
// ===================================================

// ===============================
// Form Submission
// ===============================

form.addEventListener("submit", function (e) {

    e.preventDefault();

    // Show Loader

    loader.style.display = "block";

    // Hide Popup

    popup.style.display = "none";

    // Simulate Registration

    setTimeout(function () {

        // Hide Loader

        loader.style.display = "none";

        // Show Success Popup

        popup.style.display = "block";

        // Reset Form

        form.reset();

        // Reset Profile Image

        preview.src =
            "https://cdn-icons-png.flaticon.com/512/847/847969.png";

        // Reset Password Strength

        strengthBar.style.width = "0%";

        strengthBar.style.background = "#ef4444";

        // Clear Username Message

        userMessage.innerHTML = "";

        // Hide Password

        password.type = "password";

        togglePassword.innerHTML =
            '<i class="fa-solid fa-eye"></i>';

    }, 2000);

});

// ===============================
// Close Success Popup
// ===============================

if (closePopup) {

    closePopup.addEventListener("click", function () {

        popup.style.display = "none";

    });

}

// ===============================
// Auto Close Popup
// ===============================

function autoClosePopup() {

    setTimeout(function () {

        popup.style.display = "none";

    }, 3000);

}

// ===============================
// Page Load Animation
// ===============================

window.addEventListener("load", function () {

    document.body.style.opacity = "1";

});

// ===============================
// Disable Multiple Submissions
// ===============================

form.addEventListener("submit", function () {

    const submitButton = document.getElementById("registerBtn");

    submitButton.disabled = true;

    setTimeout(function () {

        submitButton.disabled = false;

    }, 2000);

});

// ===============================
// Close Popup Automatically
// ===============================

popup.addEventListener("transitionend", function () {

    if (popup.style.display === "block") {

        autoClosePopup();

    }

});

// ===================================================
// End of script.js
// ===================================================