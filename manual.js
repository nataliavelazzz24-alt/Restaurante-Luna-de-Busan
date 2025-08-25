// Música de fondo
const btnMusica = document.getElementById("btnMusica");
let audio = new Audio("musica-fondo.mp3");
let reproduciendo = false;

btnMusica.addEventListener("click", () => {
    if (!reproduciendo) {
        audio.play();
        btnMusica.textContent = "⏸ Pausar Música";
        reproduciendo = true;
    } else {
        audio.pause();
        btnMusica.textContent = "🎵 Música";
        reproduciendo = false;
    }
});

// Pantalla de carga
window.addEventListener("load", () => {
    const loader = document.getElementById("loader");
    const contenido = document.getElementById("contenido");

    setTimeout(() => {
        loader.style.display = "none";
        contenido.classList.remove("hidden");
    }, 2000); // 2 segundos antes de mostrar
});


