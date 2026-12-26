

const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

let stars = [];

function resize() {
    canvas.width = window.innerWidth * devicePixelRatio;
    canvas.height = window.innerHeight * devicePixelRatio;

    ctx.setTransform(
        devicePixelRatio, 0,
        0, devicePixelRatio, 0, 0
    );

    stars = Array.from({ length: 220 }, () => ({
        x: Math.random() * innerWidth,
        y: Math.random() * innerHeight,
        r: Math.random() * 1.4 + 0.3,
        a: Math.random() * 0.7,
        speed: Math.random() * 0.004 + 0.001
    }));
}

function draw(time) {
    ctx.clearRect(0, 0, innerWidth, innerHeight);

    stars.forEach(star => {
        ctx.globalAlpha =
            star.a * (0.7 + Math.sin(time * star.speed) * 0.3);

        ctx.fillStyle = "#dce8ff";
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fill();
    });

    ctx.globalAlpha = 1;

    requestAnimationFrame(draw);
}

window.addEventListener("resize", resize);

resize();
requestAnimationFrame(draw);



const form = document.getElementById("chatForm");
const prompt = document.getElementById("prompt");
const messages = document.getElementById("messages");

const welcomeHTML = `
    <div class="welcome" id="welcome">
        <div class="big-orb"></div>
        <h1>Que puis-je faire pour vous ?</h1>
        <p>
            Posez une question, partagez une idée
            ou commencez une conversation avec Orion.
        </p>
    </div>
`;


/* AJOUTER UN MESSAGE */

function addMessage(text, type) {

    document.getElementById("welcome")?.remove();

    const message = document.createElement("div");
    message.className = "message " + type;

    const avatar = document.createElement("div");
    avatar.className = "avatar";
    avatar.textContent = type === "user" ? "Me" : "✦";

    const bubble = document.createElement("div");
    bubble.className = "bubble";
    bubble.textContent = text;

    message.appendChild(avatar);
    message.appendChild(bubble);

    messages.appendChild(message);

    messages.scrollTop = messages.scrollHeight;
}




form.addEventListener("submit", function(event) {

    event.preventDefault();

    const text = prompt.value.trim();

    if (!text) return;

    addMessage(text, "user");

    prompt.value = "";
    prompt.style.height = "auto";


    setTimeout(() => {

        addMessage(
            "Bonjour ! Je suis Orion.ai. Mon intelligence artificielle sera bientôt connectée !",
            "assistant"
        );

    }, 500);

});


/* AGRANDIR LA ZONE DE TEXTE */

prompt.addEventListener("input", () => {

    prompt.style.height = "auto";

    prompt.style.height =
        Math.min(prompt.scrollHeight, 130) + "px";

});


/* NOUVELLE CONVERSATION */

document.getElementById("newChat").addEventListener("click", () => {

    messages.innerHTML = welcomeHTML;
    prompt.value = "";
    prompt.focus();

});


/* EFFACER */

document.getElementById("clearChat").addEventListener("click", () => {

    messages.innerHTML = welcomeHTML;

});
