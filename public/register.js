// Track which fields have been touched
const touched = {
    firstName: false,
    lastName: false,
    email: false,
    username: false,
    password: false,
    confirmPassword: false
};

// blur event listeners to mark fields as touched
document.getElementById('firstName').addEventListener('blur', () => { touched.firstName = true; validateForm(); });
document.getElementById('lastName').addEventListener('blur', () => { touched.lastName = true; validateForm(); });
document.getElementById('email').addEventListener('blur', () => { touched.email = true; validateForm(); });
document.getElementById('username').addEventListener('blur', () => { touched.username = true; validateForm(); });
document.getElementById('password').addEventListener('blur', () => { touched.password = true; validateForm(); });
document.getElementById('confirm-password').addEventListener('blur', () => { touched.confirmPassword = true; validateForm(); });

function validateForm(showAllErrors = false) {
    let isValid = true;

    //get input values
    const firstName = document.getElementById("firstName");
    const lastName = document.getElementById("lastName");
    const email = document.getElementById("email");
    const username = document.getElementById("username");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirm-password");

    //get error elements
    const firstNameError = document.getElementById("firstNameError");
    const lastNameError = document.getElementById("lastNameError");
    const emailError = document.getElementById("emailError");
    const usernameError = document.getElementById("usernameError");
    const passwordError = document.getElementById("passwordError");
    const confirmPassError = document.getElementById("confirmPassError");

    // Clear previous errors
    firstNameError.textContent = "";
    lastNameError.textContent = "";
    emailError.textContent = "";
    usernameError.textContent = "";
    passwordError.textContent = "";
    confirmPassError.textContent = "";

    //validate first name field
    const namePattern = /^[a-zA-Z\s\-]*$/;
    if (!namePattern.test(firstName.value)) {
        if(touched.firstName || showAllErrors) {
            firstNameError.textContent = "Your first name cannot contain numbers or special characters."
        }
        isValid = false;
    }

    //validate last name field
    if (!namePattern.test(lastName.value)) {
        if(touched.lastName || showAllErrors) {
            lastNameError.textContent = "Your last name cannot contain numbers or special characters."
        }
        isValid = false;
    }

    // validate email field
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.value)) {
        if(touched.email || showAllErrors) {
            emailError.textContent = "Please enter a valid email address.";
        }
        isValid = false;
    }

    //username validation
    const usernamePattern = /^[a-zA-Z0-9]{5,16}$/;
    if (!usernamePattern.test(username.value)) {
        if(touched.username || showAllErrors) {
            usernameError.textContent = "Username can not contain special characters or spaces."
        }
        isValid = false;
    } else if (username.value.length < 5) {
        if(touched.username || showAllErrors) {
            usernameError.textContent = "Username must be between 5 and 16 characters."
        }
        isValid = false;
    }

    //validate password
    let passwordErrors = [];

    if (password.value.length < 8 || password.value.length > 20) {
        passwordErrors.push("Password must be between 8 and 20 characters");
    }
    if (!/[a-z]/.test(password.value) || !/[A-Z]/.test(password.value)) {
        passwordErrors.push("Password must contain upper and lowercase letters");
    }
    if (!/\d/.test(password.value)) {
        passwordErrors.push("Password must contain at least one number");
    }
    if (!/[^a-zA-Z0-9]/.test(password.value)) {
        passwordErrors.push("Password must contain at least one special character");
    }

    if (passwordErrors.length > 0) {
        if (touched.password || showAllErrors) {
            passwordError.innerHTML = passwordErrors.join("<br>");
        }
        isValid = false;
    }

    //confirm password matches password
    if (confirmPassword.value !== password.value) {
        if(touched.confirmPassword || showAllErrors) {
            confirmPassError.textContent = "Passwords do not match."
        }
        isValid = false;
    }

    //if validation fails, prevent form submission
    if (!isValid) {
        return false;
    }

    return true;
}

// enable submit button if form passes validation
const form = document.getElementById('login-form');
const submitBtn = document.getElementById('submit');

form.addEventListener('input', () => {
    if (validateForm()) {
        // enable the button if valid
        submitBtn.disabled = false;
    } else {
        // disable the button if not valid
        submitBtn.disabled = true;
    }
});

// send form data to the server for registration
window.addEventListener("load", function () {
    const form = document.getElementById("login-form");
    form.addEventListener("submit", async function (event) {
        event.preventDefault();
        if (!validateForm(true)) return;

        // Gather form data
        const data = {
            firstName: document.getElementById("firstName").value,
            lastName: document.getElementById("lastName").value,
            email: document.getElementById("email").value,
            username: document.getElementById("username").value,
            password: document.getElementById("password").value
        };

        try {
            const response = await fetch("http://localhost:5000/api/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data)
            });
            const result = await response.json();
            // redirect to confirmation page
            window.location.href = "confirm.html"
        } catch (err) {
            alert("Registration failed. Please try again.");
        }
    });
});