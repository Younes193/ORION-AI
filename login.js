
const form = document.querySelector(".login-box form");
const usernameInput = document.querySelector('input[type="text"]');
const passwordInput = document.querySelector('input[type="password"]');
const button = document.querySelector(".login-box button");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const username = usernameInput.value.trim();
    const password = passwordInput.value;

    if (username === "admin" && password === "admin") {

        button.textContent = "Connexion...";
        button.disabled = true;

        setTimeout(() => {
 HEAD
            window.location.href = "test.html";
        }, 500);

    } else if (username === "orion" && password === "ai") {

        button.textContent = "Connexion...";
        button.disabled = true;

        setTimeout(() => {

 
            window.location.href = "chat.html";
        }, 500);

    } else {
        alert("Identifiant ou mot de passe incorrect !");
    }
});
