const form = document.getElementById('login-form');
const username = document.getElementById("username");
const password = document.getElementById("password");
const submitBtn = document.getElementById('submitBtn');

// Enable submit button if both fields are filled
form.addEventListener('input', () => {
    if (username.value.trim() && password.value.trim()) {
        submitBtn.disabled = false;
    } else {
        submitBtn.disabled = true;
    }
});

form.addEventListener("submit", async function (event) {
    event.preventDefault();

    const data = {
        username: username.value,
        password: password.value
    };

    try {
        const response = await fetch("http://localhost:5000/api/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });
        const result = await response.json();
        if (response.ok) {
            window.location.href = "confirm.html";
        } else {
            alert(result.message || "Login failed.");
        }
    } catch (err) {
        alert("Login failed. Please try again.");
    }
});