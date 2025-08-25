const estrellas = document.querySelectorAll('.stars span');
const comentarioInput = document.getElementById('comentario');
const btnEnviar = document.getElementById('btnEnviar');
const comentariosGuardados = document.getElementById('comentariosGuardados');

let calificacionSeleccionada = 0;

// Cargar comentarios desde localStorage
let comentarios = JSON.parse(localStorage.getItem('comentarios')) || [];
mostrarComentarios();

// Función para actualizar la visualización de las estrellas
function actualizarEstrellas(valor) {
    estrellas.forEach(star => {
        if (parseInt(star.dataset.value) <= valor) {
            star.classList.add('selected');
        } else {
            star.classList.remove('selected');
        }
    });
}

// Hover sobre estrellas
estrellas.forEach(star => {
    star.addEventListener('mouseover', () => {
        actualizarEstrellas(star.dataset.value);
    });

    star.addEventListener('mouseout', () => {
        actualizarEstrellas(calificacionSeleccionada);
    });

    star.addEventListener('click', () => {
        calificacionSeleccionada = parseInt(star.dataset.value);
        actualizarEstrellas(calificacionSeleccionada);
    });
});

// Enviar comentario
btnEnviar.addEventListener('click', () => {
    const texto = comentarioInput.value.trim();
    if (calificacionSeleccionada === 0) {
        alert('Por favor selecciona una calificación');
        return;
    }
    if (texto === '') {
        alert('Por favor escribe un comentario');
        return;
    }

    // Guardar comentario
    comentarios.push({calificacion: calificacionSeleccionada, texto});
    localStorage.setItem('comentarios', JSON.stringify(comentarios));
    mostrarComentarios();

    // Limpiar
    comentarioInput.value = '';
    calificacionSeleccionada = 0;
    actualizarEstrellas(0);
});

// Mostrar comentarios
function mostrarComentarios() {
    comentariosGuardados.innerHTML = '';
    comentarios.forEach(c => {
        const div = document.createElement('div');
        div.classList.add('comment');
        div.innerHTML = `<strong>${'★'.repeat(c.calificacion)}</strong><br>${c.texto}`;
        comentariosGuardados.appendChild(div);
    });
}

// Botón de música
const btnMusica = document.getElementById('btnMusica');
const audio = document.getElementById('audio');
btnMusica.addEventListener('click', () => {
    if(audio.paused) {
        audio.play();
        btnMusica.textContent = "🔊 Pausar";
    } else {
        audio.pause();
        btnMusica.textContent = "🎵 Música";
    }
});

// Botón de inicio
document.getElementById('btnInicio').addEventListener('click', () => {
    window.location.href = "index.html";
});
