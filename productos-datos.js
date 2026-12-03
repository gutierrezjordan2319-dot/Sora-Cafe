const CLAVE_PRODUCTOS     = "productos-sora";
const CLAVE_ULTIMO_CODIGO = "productos-sora-ultimo";

const PRODUCTOS_INICIALES = [
    { codigo: 1, nombre: "Café Americano", categoria: "Café", precio: 7.50, descripcion: "Café preparado con espresso y agua caliente, de sabor suave y equilibrado.", imagen: "imagenes/Cafe_americano.jpg" },
    { codigo: 2, nombre: "Café Cortado", categoria: "Café", precio: 9.50, descripcion: "Espresso combinado con una pequeña cantidad de leche caliente para suavizar su sabor.", imagen: "imagenes/cafe_cortado.webp" },
    { codigo: 3, nombre: "Café Filtrado", categoria: "Café", precio: 10.00, descripcion: "Café preparado mediante filtrado, resaltando sus aromas y sabores naturales.", imagen: "imagenes/Cafe_filtrado.avif" },
    { codigo: 4, nombre: "Café Helado", categoria: "Café", precio: 11.50, descripcion: "Café frío servido con hielo, ideal para disfrutar de una bebida refrescante.", imagen: "imagenes/Cafe_helado.jpg" },
    { codigo: 5, nombre: "Café con Leche", categoria: "Café", precio: 6.00, descripcion: "Café mezclado con leche caliente, ofreciendo un sabor suave y cremoso.", imagen: "imagenes/cafe_leche.png" },
    { codigo: 6, nombre: "Café Negro", categoria: "Café", precio: 8.50, descripcion: "Café de sabor intenso preparado sin leche, ideal para quienes prefieren un sabor fuerte.", imagen: "imagenes/cafe_negro.webp" },
    { codigo: 7, nombre: "Cappuccino", categoria: "Bebidas", precio: 7.00, descripcion: "Espresso acompañado de leche vaporizada y una capa de espuma cremosa.", imagen: "imagenes/cappuccino.webp" },
    { codigo: 8, nombre: "Café Frio", categoria: "Bebidas", precio: 6.50, descripcion: "Bebida de café fría y refrescante, preparada para disfrutarla especialmente en días calurosos.", imagen: "imagenes/Cold_brew.jpg" },
    { codigo: 9, nombre: "Doppio", categoria: "Bebidas", precio: 8.00, descripcion: "Doble espresso con un sabor más intenso y una mayor concentración de café.", imagen: "imagenes/Doppio.jpg" },
    { codigo: 10, nombre: "Espresso", categoria: "Café", precio: 7.50, descripcion: "Café concentrado de sabor intenso, preparado mediante la extracción a presión.", imagen: "imagenes/Espresso.png" },
    { codigo: 11, nombre: "Frape", categoria: "Bebidas", precio: 7.00, descripcion: "Bebida fría y cremosa preparada con café, hielo y una textura refrescante.", imagen: "imagenes/Frape.jpg" },
    { codigo: 12, nombre: "Grano Arabico", categoria: "Granos", precio: 12.00, descripcion: "Grano de café de sabor suave y aromático, conocido por su agradable equilibrio.", imagen: "imagenes/imag1.jpg" },
    { codigo: 13, nombre: "Grano Geisha", categoria: "Granos", precio: 13.50, descripcion: "Café de aroma floral y perfil delicado, apreciado por sus sabores complejos.", imagen: "imagenes/imag2.jpg" },
    { codigo: 14, nombre: "Grano Typica", categoria: "Granos", precio: 14.00, descripcion: "Grano tradicional de café con un perfil equilibrado, aromático y de sabor agradable.", imagen: "imagenes/imag3.jpg" },
    { codigo: 15, nombre: "Grano Bourbon", categoria: "Granos", precio: 15.00, descripcion: "Grano de café reconocido por su dulzura y sus notas suaves y aromáticas.", imagen: "imagenes/Grano_bourbon.jpg" },
    { codigo: 16, nombre: "Grano Robusta", categoria: "Granos", precio: 14.00, descripcion: "Grano de sabor fuerte e intenso, con un cuerpo marcado y mayor presencia.", imagen: "imagenes/Grano_robusta.webp" },
    { codigo: 17, nombre: "Mocha", categoria: "Bebidas", precio: 13.00, descripcion: "Combinación de espresso, leche y chocolate que ofrece un sabor dulce y cremoso.", imagen: "imagenes/Mocha.jpg" },
    { codigo: 18, nombre: "Ristretto", categoria: "Bebidas", precio: 7.50, descripcion: "Espresso de extracción corta, concentrado y de sabor intenso.", imagen: "imagenes/Ristretto.jpg" },
    { codigo: 19, nombre: "Crema Batida", categoria: "Bebidas", precio: 15.00, descripcion: "Crema batida suave y dulce, perfecta para acompañar y complementar bebidas de café.", imagen: "imagenes/Whipped_Cream.jpg" },
    { codigo: 20, nombre: "Latte", categoria: "Bebidas", precio: 14.50, descripcion: "Espresso combinado con abundante leche vaporizada y una ligera capa de espuma.", imagen: "imagenes/latte.jpg" }
];

// Lee los productos guardados (o los iniciales si no hay nada)
function leerProductos() {
    try {
        const guardados = JSON.parse(localStorage.getItem(CLAVE_PRODUCTOS));
        if (Array.isArray(guardados)) return guardados;
    } catch (e) {}
    return PRODUCTOS_INICIALES.map(p => ({ ...p }));
}

// Guarda la lista. Devuelve true si se pudo y false si falló
function guardarProductos(lista) {
    try {
        localStorage.setItem(CLAVE_PRODUCTOS, JSON.stringify(lista));
        return true;
    } catch (e) {
        return false;
    }
}

// Vuelve al catálogo original de 20 productos
function restablecerProductos() {
    try {
        localStorage.removeItem(CLAVE_PRODUCTOS);
        localStorage.removeItem(CLAVE_ULTIMO_CODIGO);
    } catch (e) {}
    return leerProductos();
}

// Código nuevo: nunca reutiliza el de un producto eliminado
// (así un producto nuevo no hereda por error la oferta de uno borrado)
function nuevoCodigoProducto(lista) {
    let ultimo = 0;
    try {
        ultimo = Number(localStorage.getItem(CLAVE_ULTIMO_CODIGO)) || 0;
    } catch (e) {}

    const mayor = lista.reduce((m, p) => Math.max(m, p.codigo), 0);
    const siguiente = Math.max(ultimo, mayor) + 1;

    try {
        localStorage.setItem(CLAVE_ULTIMO_CODIGO, siguiente);
    } catch (e) {}
    return siguiente;
}