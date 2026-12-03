const productos = leerProductos();


const listaProductos = document.getElementById("listaProductos");
const buscarNombre = document.getElementById("buscarNombre");
const buscarCodigo = document.getElementById("buscarCodigo");
const buscarCategoria = document.getElementById("buscarCategoria");
const limpiarFiltros = document.getElementById("limpiarFiltros");
const contador = document.getElementById("contador");


function cargarCategorias() {
    const categorias = [];

    productos.forEach(producto => {
        if (!categorias.includes(producto.categoria)) {
            categorias.push(producto.categoria);
        }
    });

    categorias.forEach(categoria => {
        const opcion = document.createElement("option");

        opcion.value = categoria;
        opcion.textContent = categoria;

        buscarCategoria.appendChild(opcion);
    });
}


function mostrarProductos(lista) {
    listaProductos.innerHTML = "";

    if (lista.length === 0) {
        listaProductos.innerHTML = '<p class="sin-productos">No se encontraron productos.</p>';

        contador.textContent = "0 productos encontrados";

        return;
    }

    lista.forEach(producto => {
        const tarjeta = document.createElement("article");

        tarjeta.classList.add("producto");

        tarjeta.innerHTML = `
            <img src="${producto.imagen}" 
                 alt="${producto.nombre}" 
                 class="producto-imagen">

            <div class="producto-info">

                <span class="producto-codigo">
                    Código: ${producto.codigo}
                </span>

                <h2>${producto.nombre}</h2>

                <p class="producto-categoria">
                    ${producto.categoria}
                </p>

                <p class="producto-descripcion">
                    ${producto.descripcion}
                </p>
                ${precioHtml(producto)}
                <button class="btn-agregar" data-codigo="${producto.codigo}">
                    <i class="fa-solid fa-cart-plus"></i> Agregar
                </button>

            </div>
        `;

        listaProductos.appendChild(tarjeta);
    });

    contador.textContent =
        `${lista.length} producto${lista.length !== 1 ? "s" : ""} encontrado${lista.length !== 1 ? "s" : ""}`;
}


function filtrarProductos() {
    const nombre = buscarNombre.value.toLowerCase().trim();
    const codigo = buscarCodigo.value.trim();
    const categoria = buscarCategoria.value;

    const resultado = productos.filter(producto => {

        const coincideNombre =
            producto.nombre.toLowerCase().includes(nombre);

        const coincideCodigo =
            codigo === "" ||
            producto.codigo.toString() === codigo;

        const coincideCategoria =
            categoria === "" ||
            producto.categoria === categoria;

        return coincideNombre &&
               coincideCodigo &&
               coincideCategoria;
    });

    mostrarProductos(resultado);
}


buscarNombre.addEventListener("input", filtrarProductos);

buscarCodigo.addEventListener("input", filtrarProductos);

buscarCategoria.addEventListener("change", filtrarProductos);


limpiarFiltros.addEventListener("click", () => {

    buscarNombre.value = "";

    buscarCodigo.value = "";

    buscarCategoria.value = "";

    mostrarProductos(productos);
});


cargarCategorias();

mostrarProductos(productos);