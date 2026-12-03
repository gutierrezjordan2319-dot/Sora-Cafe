// ===== CRUD DE PRODUCTOS - Sora Café =====
// Usa las funciones de productos-datos.js

let listaCrud = leerProductos();   // lista de productos en pantalla
let imagenSubida = "";             // imagen subida desde el computador (si hay)
let temporizadorMensaje;

// Elementos de la página
const crudTabla         = document.getElementById("crudTabla");
const crudContador      = document.getElementById("crudContador");
const crudMensaje       = document.getElementById("crudMensaje");
const crudBuscar        = document.getElementById("crudBuscar");
const crudFiltro        = document.getElementById("crudFiltroCategoria");
const crudResTotal      = document.getElementById("crudResTotal");
const crudResCategorias = document.getElementById("crudResCategorias");
const crudResPromedio   = document.getElementById("crudResPromedio");

const crudModal         = document.getElementById("crudModal");
const crudForm          = document.getElementById("crudForm");
const crudModalTitulo   = document.getElementById("crudModalTitulo");
const crudCodigo        = document.getElementById("crudCodigo");
const crudNombre        = document.getElementById("crudNombre");
const crudCategoriaForm = document.getElementById("crudCategoriaForm");
const crudPrecio        = document.getElementById("crudPrecio");
const crudDescripcion   = document.getElementById("crudDescripcion");
const crudImagen        = document.getElementById("crudImagen");
const crudArchivo       = document.getElementById("crudArchivo");
const crudVista         = document.getElementById("crudVista");
const crudError         = document.getElementById("crudError");


/* ---------- Utilidades ---------- */

// Evita que un texto escrito se ejecute como HTML
function escaparHtml(texto) {
    return String(texto)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function mostrarMensajeCrud(texto) {
    crudMensaje.textContent = texto;
    clearTimeout(temporizadorMensaje);
    temporizadorMensaje = setTimeout(() => {
        crudMensaje.textContent = "";
    }, 3000);
}


/* ---------- Dibujar la pantalla ---------- */

// Llena el filtro y la lista de categorías con las que existen
function cargarCategorias() {
    const categorias = [...new Set(listaCrud.map(p => p.categoria))];
    const seleccionada = crudFiltro.value;

    crudFiltro.innerHTML = '<option value="">Todas las categorías</option>' +
        categorias.map(c => `<option value="${escaparHtml(c)}">${escaparHtml(c)}</option>`).join("");
    crudFiltro.value = categorias.includes(seleccionada) ? seleccionada : "";

    document.getElementById("listaCategorias").innerHTML =
        categorias.map(c => `<option value="${escaparHtml(c)}">`).join("");
}

function pintarResumen() {
    crudResTotal.textContent = listaCrud.length;
    crudResCategorias.textContent = new Set(listaCrud.map(p => p.categoria)).size;

    if (listaCrud.length > 0) {
        const suma = listaCrud.reduce((s, p) => s + p.precio, 0);
        crudResPromedio.textContent = "S/ " + (suma / listaCrud.length).toFixed(2);
    } else {
        crudResPromedio.textContent = "—";
    }
}

function pintarCrud() {
    cargarCategorias();
    pintarResumen();

    const texto = crudBuscar.value.toLowerCase().trim();
    const categoria = crudFiltro.value;

    const filtrados = listaCrud
        .filter(p => {
            const coincideTexto = texto === "" ||
                p.nombre.toLowerCase().includes(texto) ||
                String(p.codigo) === texto;
            const coincideCategoria = categoria === "" || p.categoria === categoria;
            return coincideTexto && coincideCategoria;
        })
        .sort((a, b) => a.codigo - b.codigo);

    if (filtrados.length === 0) {
        crudTabla.innerHTML = '<tr><td colspan="6" class="crud-vacio">No se encontraron productos.</td></tr>';
    } else {
        crudTabla.innerHTML = filtrados.map(p => `
            <tr>
                <td><img src="${escaparHtml(p.imagen)}" alt="${escaparHtml(p.nombre)}" class="crud-miniatura"></td>
                <td>${p.codigo}</td>
                <td>
                    <span class="crud-nombre">${escaparHtml(p.nombre)}</span>
                    <span class="crud-desc">${escaparHtml(p.descripcion)}</span>
                </td>
                <td><span class="crud-categoria">${escaparHtml(p.categoria)}</span></td>
                <td class="crud-precio">S/ ${p.precio.toFixed(2)}</td>
                <td class="crud-acciones">
                    <button type="button" class="crud-editar" data-codigo="${p.codigo}" title="Editar" aria-label="Editar">
                        <i class="fa-solid fa-pen"></i>
                    </button>
                    <button type="button" class="crud-eliminar" data-codigo="${p.codigo}" title="Eliminar" aria-label="Eliminar">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </td>
            </tr>`).join("");
    }

    crudContador.textContent = `Mostrando ${filtrados.length} de ${listaCrud.length} productos`;
}


/* ---------- Ventana de crear / editar ---------- */

function actualizarVista() {
    const origen = imagenSubida || crudImagen.value.trim();
    if (origen) {
        crudVista.src = origen;
        crudVista.hidden = false;
    } else {
        crudVista.removeAttribute("src");
        crudVista.hidden = true;
    }
}

function abrirModal(producto) {
    crudForm.reset();
    crudError.textContent = "";
    imagenSubida = "";

    if (producto) {
        // EDITAR: se llenan los campos con los datos actuales
        crudModalTitulo.textContent = "Editar producto";
        crudCodigo.value = producto.codigo;
        crudNombre.value = producto.nombre;
        crudCategoriaForm.value = producto.categoria;
        crudPrecio.value = producto.precio;
        crudDescripcion.value = producto.descripcion;

        if (producto.imagen.startsWith("data:")) {
            imagenSubida = producto.imagen;   // imagen que se había subido antes
        } else {
            crudImagen.value = producto.imagen;
        }
    } else {
        // CREAR: formulario vacío
        crudModalTitulo.textContent = "Nuevo producto";
        crudCodigo.value = "";
    }

    actualizarVista();
    crudModal.showModal();
}

// Si escribe una ruta, se descarta la imagen subida
crudImagen.addEventListener("input", () => {
    imagenSubida = "";
    actualizarVista();
});

// Si la ruta no existe, se oculta la vista previa
crudVista.addEventListener("error", () => {
    crudVista.hidden = true;
});

// Subir imagen desde el computador (se reduce de tamaño para que ocupe poco)
crudArchivo.addEventListener("change", () => {
    const archivo = crudArchivo.files[0];
    if (!archivo) return;

    if (!archivo.type.startsWith("image/")) {
        crudError.textContent = "El archivo debe ser una imagen.";
        return;
    }

    const lector = new FileReader();
    lector.onload = () => {
        const img = new Image();
        img.onload = () => {
            const maximo = 600;
            const escala = Math.min(1, maximo / Math.max(img.width, img.height));
            const lienzo = document.createElement("canvas");
            lienzo.width = Math.round(img.width * escala);
            lienzo.height = Math.round(img.height * escala);

            const ctx = lienzo.getContext("2d");
            ctx.fillStyle = "#ffffff";
            ctx.fillRect(0, 0, lienzo.width, lienzo.height);
            ctx.drawImage(img, 0, 0, lienzo.width, lienzo.height);

            imagenSubida = lienzo.toDataURL("image/jpeg", 0.8);
            crudImagen.value = "";
            crudError.textContent = "";
            actualizarVista();
        };
        img.src = lector.result;
    };
    lector.readAsDataURL(archivo);
});

// Guardar (crear o editar)
crudForm.addEventListener("submit", e => {
    e.preventDefault();

    const nombre      = crudNombre.value.trim();
    const categoria   = crudCategoriaForm.value.trim();
    const descripcion = crudDescripcion.value.trim();
    const precio      = parseFloat(crudPrecio.value);
    const imagen      = imagenSubida || crudImagen.value.trim();

    if (!nombre || !categoria || !descripcion || !imagen) {
        crudError.textContent = "Completa todos los campos.";
        return;
    }
    if (isNaN(precio) || precio <= 0) {
        crudError.textContent = "Ingresa un precio válido, mayor a 0.";
        return;
    }

    const datos = {
        nombre: nombre,
        categoria: categoria,
        precio: Math.round(precio * 100) / 100,
        descripcion: descripcion,
        imagen: imagen
    };

    const copia = listaCrud.slice();
    let mensaje;

    if (crudCodigo.value) {
        // ACTUALIZAR
        const posicion = copia.findIndex(p => p.codigo === Number(crudCodigo.value));
        copia[posicion] = { ...copia[posicion], ...datos };
        mensaje = "Producto actualizado correctamente.";
    } else {
        // CREAR
        copia.push({ codigo: nuevoCodigoProducto(copia), ...datos });
        mensaje = "Producto agregado correctamente.";
    }

    if (!guardarProductos(copia)) {
        crudError.textContent = "No se pudo guardar. Prueba con una imagen más pequeña.";
        return;
    }

    listaCrud = copia;
    crudModal.close();
    pintarCrud();
    mostrarMensajeCrud(mensaje);
});


/* ---------- Eventos de la pantalla ---------- */

document.getElementById("btnNuevo").addEventListener("click", () => abrirModal(null));
document.getElementById("crudCerrarModal").addEventListener("click", () => crudModal.close());
document.getElementById("crudCancelar").addEventListener("click", () => crudModal.close());

// Clic fuera de la ventana = cerrar
crudModal.addEventListener("click", e => {
    if (e.target === crudModal) crudModal.close();
});

crudBuscar.addEventListener("input", pintarCrud);
crudFiltro.addEventListener("change", pintarCrud);

// Botones Editar y Eliminar de cada fila
crudTabla.addEventListener("click", e => {
    const botonEditar   = e.target.closest(".crud-editar");
    const botonEliminar = e.target.closest(".crud-eliminar");

    if (botonEditar) {
        const producto = listaCrud.find(p => p.codigo === Number(botonEditar.dataset.codigo));
        if (producto) abrirModal(producto);
    }

    if (botonEliminar) {
        const producto = listaCrud.find(p => p.codigo === Number(botonEliminar.dataset.codigo));
        if (!producto) return;

        if (!confirm(`¿Eliminar "${producto.nombre}"? Esta acción no se puede deshacer.`)) return;

        const copia = listaCrud.filter(p => p.codigo !== producto.codigo);
        guardarProductos(copia);
        listaCrud = copia;
        pintarCrud();
        mostrarMensajeCrud("Producto eliminado.");
    }
});

// Volver al catálogo original
document.getElementById("btnRestablecer").addEventListener("click", () => {
    if (!confirm("Se perderán todos los cambios y volverá el catálogo original de 20 productos. ¿Continuar?")) return;

    listaCrud = restablecerProductos();
    pintarCrud();
    mostrarMensajeCrud("Catálogo restablecido.");
});

pintarCrud();