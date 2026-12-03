const CLAVE_CARRITO = "carrito-sora";   
let carrito = [];                     

try {
    carrito = JSON.parse(localStorage.getItem(CLAVE_CARRITO)) || [];
} catch (e) {
    carrito = [];
}

const cBoton    = document.getElementById("btn-carrito");
const cContador = document.getElementById("carrito-contador");
const cPanel    = document.getElementById("carrito-panel");
const cOverlay  = document.getElementById("carrito-overlay");
const cItems    = document.getElementById("carrito-items");
const cTotal    = document.getElementById("carrito-total");
const cToast    = document.getElementById("carrito-toast");


carrito = carrito.filter(item => buscarProducto(item.codigo));

function buscarProducto(codigo) {
    return productos.find(p => p.codigo === codigo);
}

function guardarCarrito() {
    localStorage.setItem(CLAVE_CARRITO, JSON.stringify(carrito));
}

function calcularTotal() {
    return carrito.reduce((suma, item) => {
        const p = buscarProducto(item.codigo);
        return suma + (p ? precioFinal(p) * item.cantidad : 0);
    }, 0);
}

function pintarCarrito() {
    cPanel.classList.remove("compra-ok");

    const unidades = carrito.reduce((s, item) => s + item.cantidad, 0);
    cContador.textContent = unidades;
    cContador.style.display = unidades > 0 ? "flex" : "none";
    cTotal.textContent = "S/ " + calcularTotal().toFixed(2);

    if (carrito.length === 0) {
        cItems.innerHTML = `
            <div class="carrito-vacio">
                <i class="fa-solid fa-mug-hot"></i>
                <p>Tu carrito está vacío</p>
            </div>`;
        return;
    }

    cItems.innerHTML = carrito.map(item => {
        const p = buscarProducto(item.codigo);
        return `
            <div class="carrito-item">
                <img src="${p.imagen}" alt="${p.nombre}">
                <div>
                    <h3>${p.nombre}</h3>
                    <span class="carrito-item-precio">S/ ${precioFinal(p).toFixed(2)}</span>
                    <div class="carrito-cantidad">
                        <button data-accion="menos" data-codigo="${p.codigo}">−</button>
                        <span>${item.cantidad}</span>
                        <button data-accion="mas" data-codigo="${p.codigo}">+</button>
                    </div>
                </div>
                <button class="carrito-quitar" data-accion="quitar" data-codigo="${p.codigo}" aria-label="Quitar">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>`;
    }).join("");
}

// Mensajito de abajo
function mostrarToast(texto) {
    cToast.textContent = texto;
    cToast.classList.add("mostrar");
    clearTimeout(mostrarToast.temporizador);
    mostrarToast.temporizador = setTimeout(() => cToast.classList.remove("mostrar"), 1800);
}

function agregarAlCarrito(codigo) {
    const existente = carrito.find(item => item.codigo === codigo);

    if (existente) {
        existente.cantidad++;
    } else {
        carrito.push({ codigo: codigo, cantidad: 1 });
    }

    guardarCarrito();
    pintarCarrito();

    // Animación del numerito
    cContador.classList.remove("salto");
    void cContador.offsetWidth;
    cContador.classList.add("salto");

    mostrarToast(buscarProducto(codigo).nombre + " agregado al carrito");
}

function cambiarCantidad(codigo, cambio) {
    const item = carrito.find(i => i.codigo === codigo);
    if (!item) return;

    item.cantidad += cambio;
    if (item.cantidad <= 0) {
        quitarDelCarrito(codigo);
        return;
    }
    guardarCarrito();
    pintarCarrito();
}

function quitarDelCarrito(codigo) {
    carrito = carrito.filter(item => item.codigo !== codigo);
    guardarCarrito();
    pintarCarrito();
}

function abrirCarrito() {
    pintarCarrito();
    cPanel.classList.add("abierto");
    cOverlay.classList.add("activo");
}

function cerrarCarrito() {
    cPanel.classList.remove("abierto");
    cOverlay.classList.remove("activo");
}

function comprar() {
    if (carrito.length === 0) {
        mostrarToast("Agrega productos antes de comprar");
        return;
    }

    const totalPagado = calcularTotal();
    const numeroPedido = Math.floor(10000 + Math.random() * 90000);

    // Vaciar carrito
    carrito = [];
    guardarCarrito();
    cContador.style.display = "none";

    // Mostrar mensaje de compra exitosa
    cPanel.classList.add("compra-ok");
    cItems.innerHTML = `
        <div class="carrito-exito">
            <i class="fa-solid fa-circle-check"></i>
            <h3>¡Gracias por tu compra!</h3>
            <p>Pedido N° ${numeroPedido}</p>
            <p>Total pagado: <strong>S/ ${totalPagado.toFixed(2)}</strong></p>
            <button data-accion="seguir">Seguir comprando</button>
        </div>`;
}

// ===== Eventos =====

// Botón "Agregar" de las tarjetas
document.addEventListener("click", e => {
    const boton = e.target.closest(".btn-agregar");
    if (!boton) return;
    agregarAlCarrito(Number(boton.dataset.codigo));
});

// Botones dentro del carrito (+, −, quitar, seguir comprando)
cItems.addEventListener("click", e => {
    const boton = e.target.closest("[data-accion]");
    if (!boton) return;

    const codigo = Number(boton.dataset.codigo);

    if (boton.dataset.accion === "mas")    cambiarCantidad(codigo, 1);
    if (boton.dataset.accion === "menos")  cambiarCantidad(codigo, -1);
    if (boton.dataset.accion === "quitar") quitarDelCarrito(codigo);
    if (boton.dataset.accion === "seguir") cerrarCarrito();
});

cBoton.addEventListener("click", abrirCarrito);
cOverlay.addEventListener("click", cerrarCarrito);
document.getElementById("carrito-cerrar").addEventListener("click", cerrarCarrito);
document.getElementById("carrito-comprar").addEventListener("click", comprar);
document.getElementById("carrito-vaciar").addEventListener("click", () => {
    carrito = [];
    guardarCarrito();
    pintarCarrito();
});
document.addEventListener("keydown", e => {
    if (e.key === "Escape") cerrarCarrito();
});

pintarCarrito();