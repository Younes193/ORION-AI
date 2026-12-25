
const form = document.querySelector(".login-box form");
const emailInput = document.querySelector('input[type="email"]');
const passwordInput = document.querySelector('input[type="password"]');
const button = document.querySelector(".login-box button");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const username = emailInput.value.trim();
    const password = passwordInput.value;

    if (username === "admin" && password === "admin") {
        button.textContent = "Connexion...";
        button.disabled = true;

        setTimeout(() => {
    window.location.assign("./lib/html/chat.html");
}, 500);

    } else {
        alert("Identifiant ou mot de passe incorrect !");
    }
});
