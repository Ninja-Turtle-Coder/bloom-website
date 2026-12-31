/* ===================================
   MOBILE NAVIGATION
=================================== */

const menuToggle = document.querySelector(".menu-toggle");

const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("show");

        const isOpen = navLinks.classList.contains("show");

        menuToggle.setAttribute("aria-expanded", String(isOpen));

        if (isOpen) {
            menuToggle.textContent = "✕";
        } else {
            menuToggle.textContent = "☰";
        }

    });

}


/* ===================================
   AUTOMATIC FOOTER YEAR
=================================== */

const yearElements = document.querySelectorAll(".year");

yearElements.forEach(function (element) {

    element.textContent = new Date().getFullYear();

});


/* ===================================
   SIGN UP FORM
=================================== */

const signupForm = document.getElementById("signup-form");

if (signupForm) {

    const nameInput = document.getElementById("name");

    const emailInput = document.getElementById("email");

    const passwordInput = document.getElementById("password");

    const agreeCheckbox = document.getElementById("agree");

    const togglePassword = document.getElementById("toggle-password");

    const formMessage = document.getElementById("form-message");


    /* ===================================
       SHOW / HIDE PASSWORD
    =================================== */

    togglePassword.addEventListener("click", function () {

        if (passwordInput.type === "password") {

            passwordInput.type = "text";

            togglePassword.textContent = "Hide";

            togglePassword.setAttribute(
                "aria-label",
                "Hide password"
            );

        } else {

            passwordInput.type = "password";

            togglePassword.textContent = "Show";

            togglePassword.setAttribute(
                "aria-label",
                "Show password"
            );

        }

    });


    /* ===================================
       DISPLAY ERROR
    =================================== */

    function showError(inputId, message) {

        const errorElement = document.getElementById(
            inputId + "-error"
        );

        errorElement.textContent = message;

        if (inputId !== "agree") {

            const input = document.getElementById(inputId);

            input.setAttribute(
                "aria-invalid",
                String(message !== "")
            );

        }

    }


    /* ===================================
       FORM SUBMISSION
    =================================== */

    signupForm.addEventListener("submit", function (event) {

        event.preventDefault();

        let isValid = true;


        // Clear previous messages

        showError("name", "");

        showError("email", "");

        showError("password", "");

        showError("agree", "");

        formMessage.textContent = "";


        /* Validate Name */

        const fullName = nameInput.value.trim();

        if (fullName.length < 2) {

            showError(
                "name",
                "Please enter at least 2 characters."
            );

            isValid = false;

        }


        /* Validate Email */

        if (!emailInput.validity.valid) {

            showError(
                "email",
                "Please enter a valid email address."
            );

            isValid = false;

        }


        /* Validate Password */

        if (passwordInput.value.length < 8) {

            showError(
                "password",
                "Password must contain at least 8 characters."
            );

            isValid = false;

        }


        /* Validate Checkbox */

        if (!agreeCheckbox.checked) {

            showError(
                "agree",
                "Please agree before continuing."
            );

            isValid = false;

        }


        /* ===================================
           IF VALIDATION FAILS
        =================================== */

        if (!isValid) {

            formMessage.textContent =
                "Please correct the highlighted fields.";

            formMessage.style.background = "#fff0ed";

            formMessage.style.color = "#a43b36";

            return;

        }


        /* ===================================
           SUCCESS MESSAGE
        =================================== */

        const firstName = fullName.split(/\s+/)[0];

        formMessage.textContent =
            "Welcome, " + firstName +
            "! Your form was validated successfully. " +
            "This is a demo, so no account was created.";

        formMessage.style.background = "#e6f3df";

        formMessage.style.color = "#285b36";


        /* Reset Form */

        signupForm.reset();

        passwordInput.type = "password";

        togglePassword.textContent = "Show";

        togglePassword.setAttribute(
            "aria-label",
            "Show password"
        );

    });

}