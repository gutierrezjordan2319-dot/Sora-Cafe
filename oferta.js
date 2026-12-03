// ===== OFERTAS DE NAVIDAD - Sora Café =====
// Para agregar o cambiar una oferta, solo edita esta lista:
//   codigo    = el código del producto (el de productos.js)
//   descuento = porcentaje de descuento
//   etiqueta  = texto chiquito sobre el nombre
const ofertas = [
    { codigo: 20, descuento: 20, etiqueta: "Especial navideño" },
    { codigo: 17, descuento: 15, etiqueta: "Dulce Navidad" },
    { codigo: 7,  descuento: 10, etiqueta: "Clásico de invierno" },
    { codigo: 13, descuento: 25, etiqueta: "Regalo para ti" }
];

// Devuelve el descuento de un producto (0 si no tiene oferta)
function obtenerDescuento(codigo) {
    const oferta = ofertas.find(o => o.codigo === codigo);
    return oferta ? oferta.descuento : 0;
}

// Devuelve el precio ya con descuento
function precioFinal(producto) {
    const descuento = obtenerDescuento(producto.codigo);
    return Math.round(producto.precio * (100 - descuento)) / 100;
}

// Precio que se muestra en las tarjetas del catálogo
function precioHtml(producto) {
    const descuento = obtenerDescuento(producto.codigo);

    if (descuento === 0) {
        return `<p class="producto-precio">S/ ${producto.precio.toFixed(2)}</p>`;
    }

    return `
        <p class="producto-precio">
            S/ ${precioFinal(producto).toFixed(2)}
            <span class="precio-antes">S/ ${producto.precio.toFixed(2)}</span>
            <span class="etiqueta-desc">-${descuento}%</span>
        </p>`;
}

// Dibuja las tarjetas de ofertas
function mostrarOfertas() {
    const contenedor = document.getElementById("listaOfertas");
    if (!contenedor) return;

    contenedor.innerHTML = ofertas.map(oferta => {
        const p = productos.find(x => x.codigo === oferta.codigo);
        if (!p) return "";

        return `
            <article class="oferta">
                <span class="oferta-badge">-${oferta.descuento}%</span>
                <img src="${p.imagen}" alt="${p.nombre}" class="oferta-imagen">

                <div class="oferta-info">
                    <span class="oferta-etiqueta">
                        <i class="fa-solid fa-gift"></i> ${oferta.etiqueta}
                    </span>
                    <h3>${p.nombre}</h3>

                    <p class="oferta-precios">
                        <span class="precio-nuevo">S/ ${precioFinal(p).toFixed(2)}</span>
                        <span class="precio-antes">S/ ${p.precio.toFixed(2)}</span>
                    </p>
                    <p class="oferta-ahorro">Ahorras S/ ${(p.precio - precioFinal(p)).toFixed(2)}</p>

                    <button class="btn-agregar" data-codigo="${p.codigo}">
                        <i class="fa-solid fa-cart-plus"></i> Agregar
                    </button>
                </div>
            </article>`;
    }).join("");
}

// Se ejecuta cuando la página ya cargó todos los scripts
document.addEventListener("DOMContentLoaded", mostrarOfertas);