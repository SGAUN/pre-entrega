function mostrarRecordatorioOperaciones() {
    setInterval(() => {
        Toastify({
            text: "Recordatorio: los productos agregados se veran en la pestaña [Carrito]",
            duration: 8000,
            gravity: "bottom",
            position: "left",
            close: true,
            stopOnFocus: true,
            style: {
                background: "linear-gradient(120deg, #0b1d3a 0%, #1a2638 80%)",
                color: "#f9ca24",
                textDecoration: "underline",
                border: "2px solid transparent",
                borderImage: "linear-gradient(90deg, #7cff44, #66fcf1) 1",
            },
        }).showToast();
    }, intervaloRecordatorio);
}
mostrarRecordatorioOperaciones();

//compara si 2 productos son iguales
const sonIguales2Productos = (producto1, producto2) =>
    `${producto1.nombre}|${producto1.categoria}|${producto1.precio}|${producto1.moneda}` ==
    `${producto2.nombre}|${producto2.categoria}|${producto2.precio}|${producto2.moneda}`;

// agrega uno o varios productos a la lista, y si existe aumenta la cantidad (1ra forma de agregar producto)
function agregarProducto(listaProductos, ...nuevosProductos) {
    nuevosProductos.forEach((productoNuevo) => {
        let productoExistente = listaProductos.find((productoEnLista) =>
            sonIguales2Productos(productoEnLista, productoNuevo),
        );
        productoExistente ? (productoExistente.cantidad += productoNuevo.cantidad) : listaProductos.push(productoNuevo);
    });
    guardarLista();
}

//BOTONES DE AGREGAR LISTA MUEBLES
const urlListaMuebles = "../data/lista-muebles-edicion-limitada.json";
function agregarMaterialMuebles(listaProductos, listaProductosAñadir) {
    const productosParaAgregar = listaProductosAñadir.map(
        (material) =>
            new Producto(material.nombre, material.categoria, material.precio, material.moneda, material.cantidad),
    ); //por cada elemento de la listaProductosAñadir lo convierte en un objeto Producto y lo guardo en un array
    agregarProducto(listaProductos, ...productosParaAgregar); //ese array lo paso elemento por elemento y lo agrega
} //carga a la listaProductos los datos de la listaProductosAñadir
async function obtenerListaProductos(listaProductos, id, textoMensaje) {
    textoMensaje.textContent = "[?] Agregando productos...";
    try {
        const response = await fetch(urlListaMuebles);
        const data = await response.json();
        const muebleEncontrado = data.find((mueble) => mueble.id == id); //segun la id busco el mueble
        agregarMaterialMuebles(listaProductos, muebleEncontrado.material); //al encontrarlo agrego la lista de materiales
        setTimeout(() => {
            textoMensaje.textContent = "[O] Se agregaron los productos!";
            alertMensaje("Se agregaron los productos del conjunto", "success");
        }, 1000);
    } catch (error) {
        textoMensaje.textContent = "[X] Error al cargar los productos";
        alertMensaje("Error al cargar los productos", "error");
        console.error("Error obteniendo la lista de productos:", error);
    } finally {
        setTimeout(() => {
            textoMensaje.textContent = "Productos disponibles";
        }, 3000);
    }
}
//BOTON DE AGREGAR SILLA TALLER
let btnAgregarSillaTaller = document.getElementById("btn-agregar-silla-taller");
let alertAñadirSillaTaller = document.getElementById("alert-agregar-silla-taller");
btnAgregarSillaTaller.onclick = () => {
    obtenerListaProductos(listaProductos, 1, alertAñadirSillaTaller);
}; //al hacer click carga productos muebles
//BOTON DE AGREGAR MESA AUXILIAR
let btnAgregarMesaAuxiliar = document.getElementById("btn-agregar-mesa-auxiliar");
let alertAñadirMesaAuxiliar = document.getElementById("alert-agregar-mesa-auxiliar");
btnAgregarMesaAuxiliar.onclick = () => {
    obtenerListaProductos(listaProductos, 2, alertAñadirMesaAuxiliar);
}; //al hacer click carga productos muebles
//BOTON DE AGREGAR MESA DE TRABAJO
let btnAgregarMesaTrabajo = document.getElementById("btn-agregar-mesa-trabajo");
let alertAñadirMesaTrabajo = document.getElementById("alert-agregar-mesa-trabajo");
btnAgregarMesaTrabajo.onclick = () => {
    obtenerListaProductos(listaProductos, 3, alertAñadirMesaTrabajo);
}; //al hacer click carga productos muebles
//BOTON DE AGREGAR LIBRERIA BASTIDOR
let btnAgregarLibreriaBastidor = document.getElementById("btn-agregar-libreria-bastidor");
let alertAñadirLibreriaBastidor = document.getElementById("alert-agregar-libreria-bastidor");
btnAgregarLibreriaBastidor.onclick = () => {
    obtenerListaProductos(listaProductos, 4, alertAñadirLibreriaBastidor);
}; //al hacer click carga productos muebles

const precioPorCm2 = 20;
const categoriaCorte = "corte a medida";
const monedaCorte = "ARS";
const selectMaterialCorte = document.getElementById("select-material-corte");
//BOTON DE AGREGAR CORTE CIRCULAR
let inputRadioCirculo = document.getElementById("input-radio-circulo");
let btnAgregarCirculo = document.getElementById("btn-agregar-circulo");
btnAgregarCirculo.onclick = () => {
    let radio = Number(inputRadioCirculo.value);
    if (!esNumeroMayorACero(radio)) {
        alertMensaje("El radio debe ser un numero mayor a 0", "warning");
    } else {
        const areaCirculo = pi * radio ** 2;
        const precioCorte = areaCirculo * precioPorCm2;
        let nombreCorte = `corte ${selectMaterialCorte.value} circular`;
        const nuevoCorte = new Producto(nombreCorte, categoriaCorte, precioCorte, monedaCorte, 1);
        agregarProducto(listaProductos, nuevoCorte);
        inputRadioCirculo.value = "";
        alertMensaje("Se agrego el corte circular al carrito");
    }
};

//BOTON DE AGREGAR CUADRADO
let inputLadoCuadrado = document.getElementById("input-lado-cuadrado");
let btnAgregarCuadrado = document.getElementById("btn-agregar-cuadrado");
btnAgregarCuadrado.onclick = () => {
    let lado = Number(inputLadoCuadrado.value);
    if (!esNumeroMayorACero(lado)) {
        alertMensaje("El lado del cuadrado debe ser un numero mayor a 0", "warning");
    } else {
        const precioCuadrado = lado ** 2 * precioPorCm2;
        let nombreCorte = `corte ${selectMaterialCorte.value} cuadrado`;
        agregarProducto(listaProductos, new Producto(nombreCorte, categoriaCorte, precioCuadrado, monedaCorte, 1));
        alertMensaje("Se agrego el corte cuadrado al carrito");
        inputLadoCuadrado.value = "";
    }
};

//BOTON DE AGREGAR RECTANGULO
let inputBaseRectangulo = document.getElementById("input-base-rectangulo");
let inputAlturaRectangulo = document.getElementById("input-altura-rectangulo");
let btnAgregarRectangulo = document.getElementById("btn-agregar-rectangulo");
btnAgregarRectangulo.onclick = () => {
    let base = Number(inputBaseRectangulo.value);
    let altura = Number(inputAlturaRectangulo.value);
    if (!esNumeroMayorACero(base)) {
        alertMensaje("La base del rectangulo debe ser un numero mayor a 0", "warning");
    } else if (!esNumeroMayorACero(altura)) {
        alertMensaje("La altura del rectangulo debe ser un numero mayor a 0", "warning");
    } else {
        const precioRectangulo = base * altura * precioPorCm2;
        let nombreCorte = `corte ${selectMaterialCorte.value} rectangular`;
        agregarProducto(
            listaProductos,
            new Producto(nombreCorte, categoriaCorte, precioRectangulo, monedaCorte, 1),
        );
        alertMensaje("Se agrego el corte rectangular al carrito");
        inputBaseRectangulo.value = "";
        inputAlturaRectangulo.value = "";
    }
};

//BOTON DE AGREGAR AREA PERSONALIZADA
let inputSuperficiePersonalizada = document.getElementById("input-superficie-personalizada");
let btnSuperficiePersonalizado = document.getElementById("btn-superficie-personalizada");
btnSuperficiePersonalizado.onclick = () => {
    let area = Number(inputSuperficiePersonalizada.value);
    if (!esNumeroMayorACero(area)) {
        alertMensaje("El area personalizada debe ser un numero mayor a 0", "warning");
    } else {
        const precioAreaPersonalizada = area * precioPorCm2;
        let nombreCorte = `corte ${selectMaterialCorte.value} personalizado`;
        agregarProducto(
            listaProductos,
            new Producto(nombreCorte, categoriaCorte, precioAreaPersonalizada, monedaCorte, 1),
        );
        alertMensaje("Se agrego el corte personalizado al carrito");
        inputSuperficiePersonalizada.value = "";
    }
};

let contenedorCatalogoHerramientas = document.getElementById("contenedor-catalogo-herramientas");
function agregarHerramienta(listaHerramienta) {
    let botonAgregarProductoMueble = document.querySelectorAll(".btn-agregar-producto-mueble");
    botonAgregarProductoMueble.forEach((boton) => {
        boton.onclick = (e) => {
            const herramientaID = parseInt(e.currentTarget.id.split("-")[4]);
            const herramientaEncontrada = listaHerramienta.find((producto) => producto.id == herramientaID);
            const nuevoProducto = new Producto(
                herramientaEncontrada.nombre,
                herramientaEncontrada.categoria,
                herramientaEncontrada.precio,
                herramientaEncontrada.moneda,
                herramientaEncontrada.cantidad,
            );
            agregarProducto(listaProductos, nuevoProducto);
            alertMensaje(`Se agrego un producto del catalogo al carrito`);
        };
    });
}
function renderProductosMuebles(listaProductosMuebles) {
    listaProductosMuebles.forEach((producto) => {
        const card = document.createElement("div");
        card.className = "col-xl-6 celda-grilla";
        card.innerHTML = `  <article class="card bg-oscuro">
                                <img src="${producto.img}" class="estilo-modos-img"/>
                                <div class="card-body card-producto">
                                    <h3>${producto.nombre}</h3>
                                    <h5>${producto.precio} ${producto.moneda}</h5>
                                    <button class="btn boton-personal btn-agregar-producto-mueble" id="btn-agregar-producto-mueble-${producto.id}">Agregar al carrito</button>
                                </div>
                            </article>`;
        contenedorCatalogoHerramientas.appendChild(card);
    });
    agregarHerramienta(listaProductosMuebles);
}
async function cargarProductosMuebles() {
    try {
        const response = await fetch("../data/lista-herramientas.json");
        const data = await response.json();
        renderProductosMuebles(data);
    } catch (error) {
        console.error("Error al cargar los productos:", error);
    }
} //agrega productos desde un json interno, y las muestra en un contenedor
cargarProductosMuebles(); //y da opcion para agregarlas a la lista (2da forma de agregar productos)
