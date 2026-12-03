
const ADMIN_USUARIO = "admin";
const ADMIN_CLAVE   = "Sora2026";

const formLogin     = document.getElementById("formLogin");
const inputUsuario  = document.getElementById("loginUsuario");
const inputClave    = document.getElementById("loginClave");
const btnVerClave   = document.getElementById("verClave");
const mensajeLogin  = document.getElementById("mensajeLogin");
const iconoHeader   = document.querySelector(".admin-boton");
const elNombreAdmin = document.getElementById("adminUsuario");

function haySesion() {
    return sessionStorage.getItem("adminSora") === "true";
}

// Muestra el login o el panel según haya sesión iniciada
function mostrarVista() {
    const activa = haySesion();

    document.documentElement.classList.toggle("con-sesion", activa);

    // La personita del header se vuelve botón de "cerrar sesión" cuando hay sesión
    iconoHeader.innerHTML = activa
        ? '<i class="fa-solid fa-right-from-bracket"></i>'
        : '<i class="fa-solid fa-user"></i>';
    iconoHeader.title = activa ? "Cerrar sesión" : "Administrador";

    if (activa) {
        elNombreAdmin.textContent = sessionStorage.getItem("adminNombre") || "Administrador";
        pintarCrud();   // viene de crud-productos.js
    }
}

function cerrarSesion() {
    sessionStorage.removeItem("adminSora");
    sessionStorage.removeItem("adminNombre");

    formLogin.reset();
    mensajeLogin.textContent = "";
    mensajeLogin.className = "login-mensaje";

    mostrarVista();
    window.scrollTo(0, 0);
}

// Mostrar u ocultar la contraseña con el ojito
btnVerClave.addEventListener("click", () => {
    const estabaVisible = inputClave.type === "text";

    inputClave.type = estabaVisible ? "password" : "text";
    btnVerClave.innerHTML = estabaVisible
        ? '<i class="fa-solid fa-eye"></i>'
        : '<i class="fa-solid fa-eye-slash"></i>';
    btnVerClave.setAttribute("aria-label",
        estabaVisible ? "Mostrar contraseña" : "Ocultar contraseña");
});

// Al enviar el formulario de login
formLogin.addEventListener("submit", e => {
    e.preventDefault();

    const usuario = inputUsuario.value.trim();
    const clave   = inputClave.value;

    // 1) Campos vacíos
    if (usuario === "" || clave === "") {
        mensajeLogin.textContent = "Ingresa tu usuario y tu contraseña.";
        mensajeLogin.className = "login-mensaje error";
        return;
    }

    // 2) Credenciales correctas: se muestra el panel en esta misma página
    if (usuario.toLowerCase() === ADMIN_USUARIO && clave === ADMIN_CLAVE) {
        sessionStorage.setItem("adminSora", "true");
        sessionStorage.setItem("adminNombre", usuario);

        formLogin.reset();
        mensajeLogin.textContent = "";
        mensajeLogin.className = "login-mensaje";

        mostrarVista();
        window.scrollTo(0, 0);
        return;
    }

    // 3) Credenciales incorrectas
    mensajeLogin.textContent = "Usuario o contraseña incorrectos.";
    mensajeLogin.className = "login-mensaje error";
    inputClave.value = "";
    inputClave.focus();
});

// Cerrar sesión: botón del panel y personita del header
document.getElementById("btnSalir").addEventListener("click", cerrarSesion);

iconoHeader.addEventListener("click", e => {
    if (haySesion()) {
        e.preventDefault();
        cerrarSesion();
    }
});

mostrarVista();