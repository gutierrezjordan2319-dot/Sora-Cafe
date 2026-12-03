const formContacto = document.getElementById("formContacto");
const mensajeContacto = document.getElementById("mensajeContacto");

formContacto.addEventListener("submit", e => {
    e.preventDefault();   // evita que la página se recargue

    const nombre  = document.getElementById("contactoNombre").value.trim();
    const email   = document.getElementById("contactoEmail").value.trim();
    const asunto  = document.getElementById("contactoAsunto").value;
    const mensaje = document.getElementById("contactoMensaje").value.trim();

    if (!nombre || !email || !asunto || !mensaje) {
        mensajeContacto.textContent = "Por favor completa todos los campos.";
        mensajeContacto.className = "form-mensaje error";
        return;
    }

    mensajeContacto.textContent = "¡Gracias " + nombre + "! Tu mensaje fue enviado, te responderemos pronto.";
    mensajeContacto.className = "form-mensaje exito";
    formContacto.reset();
});


/* ---------- 2. COMENTARIOS ---------- */
const CLAVE_COMENTARIOS = "comentarios-sora";

// Comentarios de ejemplo (puedes cambiarlos o borrarlos)
const comentariosEjemplo = [
    { nombre: "María Torres", estrellas: 5, fecha: "2026-11-10T10:00:00",
      texto: "El latte estuvo delicioso y la atención muy amable. ¡Volveré pronto!" },
    { nombre: "Carlos Ramírez", estrellas: 4, fecha: "2026-11-15T16:30:00",
      texto: "Muy buen ambiente y el café en grano es excelente. Recomiendo el Geisha." },
    { nombre: "Lucía Fernández", estrellas: 5, fecha: "2026-11-22T12:15:00",
      texto: "Las ofertas de Navidad están geniales, aproveché el descuento en el Mocha." }
];

const formComentario    = document.getElementById("formComentario");
const listaComentarios  = document.getElementById("listaComentarios");
const resumenComentarios = document.getElementById("resumenComentarios");
const mensajeComentario = document.getElementById("mensajeComentario");
const estrellasBtns     = document.querySelectorAll("#estrellasInput button");

let calificacion = 5;
let comentarios = cargarComentarios();

// Lee los comentarios guardados en el navegador (o usa los de ejemplo)
function cargarComentarios() {
    try {
        const guardados = JSON.parse(localStorage.getItem(CLAVE_COMENTARIOS));
        if (Array.isArray(guardados)) return guardados;
    } catch (e) {}
    return comentariosEjemplo.slice();
}

function guardarComentarios() {
    try {
        localStorage.setItem(CLAVE_COMENTARIOS, JSON.stringify(comentarios));
    } catch (e) {}
}

// Evita que alguien escriba código HTML dentro de un comentario
function escaparHtml(texto) {
    return texto
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function pintarEstrellasInput() {
    estrellasBtns.forEach(btn => {
        btn.classList.toggle("activa", Number(btn.dataset.valor) <= calificacion);
    });
}

function mostrarComentarios() {
    // El más nuevo primero
    const ordenados = comentarios.slice().sort((a, b) => new Date(b.fecha) - new Date(a.fecha));

    if (ordenados.length === 0) {
        resumenComentarios.textContent = "Aún no hay comentarios. ¡Sé el primero!";
        listaComentarios.innerHTML = "";
        return;
    }

    const promedio = ordenados.reduce((s, c) => s + c.estrellas, 0) / ordenados.length;
    resumenComentarios.innerHTML =
        `<strong>★ ${promedio.toFixed(1)}</strong> · ${ordenados.length} comentario${ordenados.length !== 1 ? "s" : ""}`;

    listaComentarios.innerHTML = ordenados.map(c => {
        const fecha = new Date(c.fecha).toLocaleDateString("es-PE", {
            day: "numeric", month: "long", year: "numeric"
        });
        const estrellas = "★".repeat(c.estrellas) + "☆".repeat(5 - c.estrellas);

        return `
            <article class="comentario">
                <div class="comentario-avatar">${escaparHtml(c.nombre.charAt(0).toUpperCase())}</div>
                <div>
                    <div class="comentario-cabecera">
                        <h4>${escaparHtml(c.nombre)}</h4>
                        <span class="comentario-estrellas">${estrellas}</span>
                    </div>
                    <span class="comentario-fecha">${fecha}</span>
                    <p>${escaparHtml(c.texto)}</p>
                </div>
            </article>`;
    }).join("");
}

// Clic en las estrellas
estrellasBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        calificacion = Number(btn.dataset.valor);
        pintarEstrellasInput();
    });
});

// Publicar comentario
formComentario.addEventListener("submit", e => {
    e.preventDefault();

    const nombre = document.getElementById("comNombre").value.trim();
    const texto  = document.getElementById("comTexto").value.trim();

    if (!nombre || !texto) {
        mensajeComentario.textContent = "Escribe tu nombre y tu comentario.";
        mensajeComentario.className = "form-mensaje error";
        return;
    }

    comentarios.unshift({
        nombre: nombre,
        estrellas: calificacion,
        texto: texto,
        fecha: new Date().toISOString()
    });
    comentarios = comentarios.slice(0, 30);   // máximo 30 comentarios

    guardarComentarios();
    mostrarComentarios();

    formComentario.reset();
    calificacion = 5;
    pintarEstrellasInput();

    mensajeComentario.textContent = "¡Gracias por tu comentario!";
    mensajeComentario.className = "form-mensaje exito";
});

pintarEstrellasInput();
mostrarComentarios();