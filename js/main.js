window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loading-screen").style.display = "none";
    document.getElementById("main-content").classList.remove("oculto");
  }, 2000); // 2 segundos de carga
});

function expandCard(element) {
  const expanded = document.querySelector(".card-info.expanded");
  if (expanded && expanded !== element) {
    expanded.classList.remove("expanded");
  }
  element.classList.toggle("expanded");
}

const thumbnails = document.querySelectorAll('.thumbnail');
const mainImage = document.getElementById('main-image');
const btnNext = document.querySelector('.carousel-btn.right');
const btnPrev = document.querySelector('.carousel-btn.left');

let currentIndex = 0;
let zoomTimeout;
let autoplayInterval;

function showImage(index) {
  const selectedThumb = thumbnails[index];
  thumbnails.forEach(img => img.classList.remove('active'));
  selectedThumb.classList.add('active');
  mainImage.classList.remove('zoom');
  mainImage.src = selectedThumb.src;

  clearTimeout(zoomTimeout);
  zoomTimeout = setTimeout(() => {
    mainImage.classList.add('zoom');
  }, 100);
}

function nextImage() {
  currentIndex = (currentIndex + 1) % thumbnails.length;
  showImage(currentIndex);
}

function prevImage() {
  currentIndex = (currentIndex - 1 + thumbnails.length) % thumbnails.length;
  showImage(currentIndex);
}

function startAutoplay() {
  autoplayInterval = setInterval(nextImage, 4000);
}

function stopAutoplay() {
  clearInterval(autoplayInterval);
}

thumbnails.forEach((thumb, index) => {
  thumb.addEventListener('click', () => {
    currentIndex = index;
    showImage(currentIndex);
  });
});

btnNext.addEventListener('click', () => {
  stopAutoplay();
  nextImage();
  startAutoplay();
});

btnPrev.addEventListener('click', () => {
  stopAutoplay();
  prevImage();
  startAutoplay();
});

showImage(currentIndex);
startAutoplay();

function irAPagina(pagina) {
  window.location.href = pagina;
}

function mostrarNoticias() {
  document.getElementById("noticiasPanel").style.transform = "translateX(0)";
}
function cerrarNoticias() {
  document.getElementById("noticiasPanel").style.transform = "translateX(100%)";
}

// Mostrar con animación al cargar la página
window.addEventListener("load", () => {
    notificationFloat.style.display = "block";
    notificationFloat.style.animation = "slideDown 0.8s ease forwards";
});

const notificationFloat = document.getElementById("notification-float");
const closeNotify = document.getElementById("close-notify");
const notifyYes = document.getElementById("notify-yes");
const notifyNo = document.getElementById("notify-no");

// Cerrar con X
closeNotify.addEventListener("click", () => {
    notificationFloat.style.display = "none";
});

// Cerrar al hacer click en No
notifyNo.addEventListener("click", () => {
    notificationFloat.style.display = "none";
});

// Respuesta Sí (puedes agregar funcionalidad de notificación real aquí)
notifyYes.addEventListener("click", () => {
    alert("¡Notificaciones activadas!"); // placeholder
    notificationFloat.style.display = "none";
});

// Opcional: cerrar si hace click fuera
window.addEventListener("click", (e) => {
    if(e.target == notificationFloat){
        notificationFloat.style.display = "none";
    }
});

const music = document.getElementById("background-music");

// Reproducir al cargar la página (algunos navegadores requieren interacción)
window.addEventListener("load", () => {
    music.play().catch(() => {
        // Si el navegador bloquea autoplay, puedes esperar a un click
        console.log("Autoplay bloqueado, espera interacción del usuario");
    });
});

const btnMusica = document.getElementById('btnMusica');
        const audioFondo = document.getElementById('audioFondo');

        let estaReproduciendo = false;

        btnMusica.addEventListener('click', () => {
            if (!estaReproduciendo) {
                audioFondo.play().catch(error => console.log('Error al reproducir audio:', error));
                btnMusica.textContent = '⏸️ Pausar';
                estaReproduciendo = true;
            } else {
                audioFondo.pause();
                btnMusica.textContent = '▶️ Música';
                estaReproduciendo = false;
            }
        });

    window.addEventListener('load', function() {
    // Cuando la página termine de cargar, mostrar el banner
    const banner = document.getElementById('bottom-banner');
    banner.style.display = 'block';
    
    // Opcional: animación de fade-in
    banner.style.opacity = 0;
    banner.style.transition = 'opacity 1s';
    setTimeout(() => {
        banner.style.opacity = 1;
    }, 50);
    });

const apiUrl = "http://localhost:3000"; // BACKEND

// ---------------- MODAL ----------------
const btnLogin = document.getElementById('btnLogin');
const modal = document.getElementById('modalLogin');
const closeModal = document.querySelector('.modal .close');
const nuevoCliente = document.getElementById('nuevoCliente');
const loginForm = document.getElementById('login-form');
const registroForm = document.getElementById('registro-form');
const olvidoPass = document.getElementById('olvidoPass');
const recuperarForm = document.getElementById('recuperar-form');
const cancelRegistro = document.getElementById('cancelRegistro');
const cancelRecuperar = document.getElementById('cancelRecuperar');

// Abrir modal
btnLogin.addEventListener('click', () => modal.style.display = 'flex');
// Cerrar modal
closeModal.addEventListener('click', () => modal.style.display = 'none');

// Mostrar formularios
nuevoCliente.addEventListener('click', () => {
    loginForm.classList.add('hidden');
    registroForm.classList.remove('hidden');
    recuperarForm.classList.add('hidden');
});
olvidoPass.addEventListener('click', () => {
    loginForm.classList.add('hidden');
    registroForm.classList.add('hidden');
    recuperarForm.classList.remove('hidden');
});
cancelRegistro.addEventListener('click', () => {
    registroForm.classList.add('hidden');
    loginForm.classList.remove('hidden');
});
cancelRecuperar.addEventListener('click', () => {
    recuperarForm.classList.add('hidden');
    loginForm.classList.remove('hidden');
});
