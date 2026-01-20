/* CORAZONES FLOTANDO */
function crearCorazon() {
    const c = document.createElement("div");
    c.className = "corazon";
    c.innerHTML = "❤️";
    c.style.left = Math.random() * window.innerWidth + "px";
    c.style.animationDuration = (4 + Math.random() * 3) + "s";
    document.body.appendChild(c);

    setTimeout(() => {
        c.remove();
    }, 7000);
}
setInterval(crearCorazon, 300);

/* FUEGOS ARTIFICIALES */
function crearFuego() {
    const f = document.createElement("div");
    f.className = "firework";
    f.style.left = Math.random() * window.innerWidth + "px";
    f.style.top = Math.random() * window.innerHeight + "px";
    f.style.backgroundColor =
        `hsl(${Math.random() * 360}, 100%, 60%)`;
    document.body.appendChild(f);

    setTimeout(() => {
        f.remove();
    }, 1500);
}
setInterval(crearFuego, 400);

/* FRASES QUE CAMBIAN */
const frases = [
    "Eres mi todo ❤️",
    "Mi corazón late por ti 💓",
    "Contigo todo es amor 💖",
    "Eres mi sueño hecho realidad ✨",
    "Te amo hoy y siempre 🌹"
];

let i = 0;
setInterval(() => {
    document.getElementById("frase").innerText = frases[i];
    i = (i + 1) % frases.length;
}, 3000);