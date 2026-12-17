
/* ==========================================
   1. CUENTA REGRESIVA
   Cumpleaños de Tiffany
========================================== */

// Fecha: domingo 3 de enero de 2027
// Hora: 4:00 PM

const birthday = new Date("January 3, 2027 16:00:00").getTime();

function updateCountdown() {

    const now = new Date().getTime();

    const distance = birthday - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (distance % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    const seconds = Math.floor(
        (distance % (1000 * 60)) / 1000
    );

    if (distance > 0) {

        document.getElementById("days").textContent =
            String(days).padStart(2, "0");

        document.getElementById("hours").textContent =
            String(hours).padStart(2, "0");

        document.getElementById("minutes").textContent =
            String(minutes).padStart(2, "0");

        document.getElementById("seconds").textContent =
            String(seconds).padStart(2, "0");

    } else {

        document.getElementById("days").textContent = "00";
        document.getElementById("hours").textContent = "00";
        document.getElementById("minutes").textContent = "00";
        document.getElementById("seconds").textContent = "00";

        document.querySelector(".countdown-message").textContent =
            "¡Hoy es el gran día de Tiffany! ♥";
    }
}

// Actualizar cada segundo
updateCountdown();

setInterval(updateCountdown, 1000);


/* ==========================================
   2. LLUVIA DE CORAZONES
========================================== */

const heartContainer = document.getElementById("heart-container");

const hearts = ["♥", "♡", "❤", "❣"];

function createHeart() {

    const heart = document.createElement("span");

    heart.classList.add("heart");

    heart.innerHTML =
        hearts[Math.floor(Math.random() * hearts.length)];

    // Posición horizontal aleatoria
    heart.style.left = Math.random() * 100 + "vw";

    // Tamaño aleatorio
    heart.style.fontSize =
        (Math.random() * 20 + 12) + "px";

    // Duración aleatoria
    const duration = Math.random() * 5 + 5;

    heart.style.animationDuration = duration + "s";

    // Transparencia aleatoria
    heart.style.opacity = Math.random() * 0.5 + 0.4;

    heartContainer.appendChild(heart);

    // Eliminar después de caer
    setTimeout(() => {
        heart.remove();
    }, duration * 1000);
}

// Crear corazones continuamente
setInterval(createHeart, 450);


/* ==========================================
   3. MÚSICA DE FONDO
========================================== */

const music = document.getElementById("background-music");

const musicButton = document.getElementById("music-btn");

let isPlaying = false;

musicButton.addEventListener("click", async () => {

    if (!isPlaying) {

        try {

            await music.play();

            isPlaying = true;

            musicButton.innerHTML = "♫ Pausar música";

        } catch (error) {

            console.error("No se pudo reproducir la música:", error);

            musicButton.innerHTML = "♫ Intentar reproducir";

        }

    } else {

        music.pause();

        isPlaying = false;

        musicButton.innerHTML = "♫ Reproducir música";

    }

});

// Si la música termina o se pausa desde el navegador
music.addEventListener("ended", () => {

    isPlaying = false;

    musicButton.innerHTML = "♫ Reproducir música";

});


/* ==========================================
   4. ANIMACIÓN DE ENTRADA
========================================== */

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

    console.log("¡Bienvenidos al reino de Tiffany! ♥");

});
