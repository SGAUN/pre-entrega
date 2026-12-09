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
    const FigurasParaAgregar = listaProductosAñadir.map(
        (material) =>
            new Producto(material.nombre, material.categoria, material.precio, material.moneda, material.cantidad),
    ); //por cada elemento de la listaProductosAñadir lo convierte en un objeto Figura2D y lo guardo en un array
    agregarProducto(listaProductos, ...FigurasParaAgregar); //ese array lo paso elemento por elemento y lo agrega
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
        textoMensaje.textContent = "[X] Error al cargar las figuras";
        alertMensaje("Error al cargar las figuras", "error");
        console.error("Error obteniendo la lista de figuras:", error);
    } finally {
        setTimeout(() => {
            textoMensaje.textContent = "Figuras disponibles";
        }, 3000);
    }
}
//BOTON DE AGREGAR SILLA TALLER
let btnAgregarSillaTaller = document.getElementById("btn-agregar-silla-taller");
let alertAñadirSillaTaller = document.getElementById("alert-agregar-silla-taller");
btnAgregarSillaTaller.onclick = () => {
    obtenerListaProductos(listaProductos, 1, alertAñadirSillaTaller);
}; //al hacer click carga figuras
//BOTON DE AGREGAR MESA AUXILIAR
let btnAgregarMesaAuxiliar = document.getElementById("btn-agregar-mesa-auxiliar");
let alertAñadirMesaAuxiliar = document.getElementById("alert-agregar-mesa-auxiliar");
btnAgregarMesaAuxiliar.onclick = () => {
    obtenerListaProductos(listaProductos, 2, alertAñadirMesaAuxiliar);
}; //al hacer click carga figuras
//BOTON DE AGREGAR MESA DE TRABAJO
let btnAgregarMesaTrabajo = document.getElementById("btn-agregar-mesa-trabajo");
let alertAñadirMesaTrabajo = document.getElementById("alert-agregar-mesa-trabajo");
btnAgregarMesaTrabajo.onclick = () => {
    obtenerListaProductos(listaProductos, 3, alertAñadirMesaTrabajo);
}; //al hacer click carga figuras
//BOTON DE AGREGAR LIBRERIA BASTIDOR
let btnAgregarLibreriaBastidor = document.getElementById("btn-agregar-libreria-bastidor");
let alertAñadirLibreriaBastidor = document.getElementById("alert-agregar-libreria-bastidor");
btnAgregarLibreriaBastidor.onclick = () => {
    obtenerListaProductos(listaProductos, 4, alertAñadirLibreriaBastidor);
}; //al hacer click carga figuras

const precioPorCm2 = 20;
const categoriaCorte = "corte a medida";
const monedaCorte = "ARS";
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
        const nuevoCorte = new Producto("corte circular", categoriaCorte, precioCorte, monedaCorte, 1);
        agregarProducto(listaProductos, nuevoCorte);
        inputRadioCirculo.value = "";
        alertMensaje("Se agrego un circulo a la lista de figuras");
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
        agregarProducto(listaProductos, new Producto("corte cuadrado", categoriaCorte, precioCuadrado, monedaCorte, 1));
        alertMensaje("Se agrego un cuadrado a la lista de figuras");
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
        agregarProducto(
            listaProductos,
            new Producto("corte rectangular", categoriaCorte, precioRectangulo, monedaCorte, 1),
        );
        alertMensaje("Se agrego un rectangulo a la lista de figuras");
        inputBaseRectangulo.value = "";
        inputAlturaRectangulo.value = "";
    }
};

//BOTON DE AGREGAR AREA PERSONALIZADA
let inputAreaPersonalizada = document.getElementById("input-area-personalizada");
let btnAreaPersonalizado = document.getElementById("btn-area-personalizada");
btnAreaPersonalizado.onclick = () => {
    let area = Number(inputAreaPersonalizada.value);
    if (!esNumeroMayorACero(area)) {
        alertMensaje("El area personalizada debe ser un numero mayor a 0", "warning");
    } else {
        const precioAreaPersonalizada = area * precioPorCm2;
        agregarProducto(
            listaProductos,
            new Producto("corte personalizado", categoriaCorte, precioAreaPersonalizada, monedaCorte, 1),
        );
        alertMensaje("Se agrego el area personalizada a la lista de figuras");
        inputAreaPersonalizada.value = "";
    }
};

/**
 *
 *
 *
 *
 *
 */
let contenedorCatalogoHerramientas = document.getElementById("contenedor-catalogo-herramientas");
function agregarHerramienta(listaHerramienta) {
    let botonAgregarFiguraArmada = document.querySelectorAll(".btn-agregar-figura-armada");
    botonAgregarFiguraArmada.forEach((boton) => {
        boton.onclick = (e) => {
            const herramientaID = parseInt(e.currentTarget.id.split("-")[3]);
            const herramientaEncontrada = listaHerramienta.find((figura) => figura.id == herramientaID);
            const nuevoProducto = new Producto(
                herramientaEncontrada.nombre,
                herramientaEncontrada.categoria,
                herramientaEncontrada.precio,
                herramientaEncontrada.moneda,
                herramientaEncontrada.cantidad,
            );
            agregarProducto(listaProductos, nuevoProducto);
            alertMensaje(`Se agrego una figuraa la lista de figuras`);
        };
    });
}
function renderFigurasArmadas(listaFigurasArmadas) {
    listaFigurasArmadas.forEach((figura) => {
        const card = document.createElement("div");
        card.className = "col-xl-6 celda-grilla";
        card.innerHTML = `  <article class="card bg-oscuro">
                                <img src="${figura.img}" class="estilo-modos-img"/>
                                <div class="card-body">
                                    <h3>${figura.nombre}</h3>
                                    <button class="btn boton-personal btn-agregar-figura-armada" id="btn-agregar-figura-${figura.id}">Agregar al carrito</button>
                                </div>
                            </article>`;
        contenedorCatalogoHerramientas.appendChild(card);
    });
    agregarHerramienta(listaFigurasArmadas);
}
async function cargarFigurasArmadas() {
    try {
        const response = await fetch("../data/lista-herramientas.json");
        const data = await response.json();
        renderFigurasArmadas(data);
    } catch (error) {
        console.error("Error al cargar las figuras armadas:", error);
    }
} //agrega figuras desde un json interno, y las muestra en un contenedor
cargarFigurasArmadas(); //y da opcion para agregarlas a la lista (2da forma de agregar figura)
