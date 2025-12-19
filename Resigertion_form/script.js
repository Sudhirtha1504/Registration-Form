const form = document.getElementById("registerForm");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    clearErrors();

    let isValid = true;

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");

    if (name.value.trim() === "") {
        showError(name, "Name is required");
        isValid = false;
    }

    if (email.value.trim() === "") {
        showError(email, "Email is required");
        isValid = false;
    } else if (!isValidEmail(email.value)) {
        showError(email, "Invalid email format");
        isValid = false;
    }

    if (password.value.trim() === "") {
        showError(password, "Password is required");
        isValid = false;
    }

    if (confirmPassword.value.trim() === "") {
        showError(confirmPassword, "Confirm your password");
        isValid = false;
    } else if (password.value !== confirmPassword.value) {
        showError(confirmPassword, "Passwords do not match");
        isValid = false;
    }

    if (isValid) {
        alert("Registration Successful!");
        form.reset();
    }
});

function showError(input, message) {
    const error = input.nextElementSibling;
    error.textContent = message;
}

function clearErrors() {
    document.querySelectorAll(".error").forEach(err => err.textContent = "");
}

function isValidEmail(email) {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(email);
}
