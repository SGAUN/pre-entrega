function mostrarRecordatorioOperaciones() {
    setInterval(() => {
        Toastify({
            text: "Tip: las areas agregadas se veran en la pestaña [Editor]",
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

const sonIguales2Figuras = (figura1, figura2) =>
    `${figura1.nombre}|${figura1.area}|${figura1.unidad}|${figura1.color}` ==
    `${figura2.nombre}|${figura2.area}|${figura2.unidad}|${figura2.color}`; //compara si 2 figuras son iguales

function agregarFigura(listaFiguras, ...nuevasFiguras) {
    nuevasFiguras.forEach((nuevaFigura) => {
        let figuraExistente = listaFiguras.find((figuraEnLista) => sonIguales2Figuras(figuraEnLista, nuevaFigura));
        figuraExistente ? (figuraExistente.cantidad += nuevaFigura.cantidad) : listaFiguras.push(nuevaFigura);
    });
    guardarLista();
} //agrega una o varias figuras a la lista, y si existe aumenta la cantidad (1ra forma de agregar figura)

//BOTON DE AGREGAR FIGURA 1 y 2
const urlListaFiguras1 = "../data/lista-figuras-1.json"; //cambiar algo de la ruta para
const urlListaFiguras2 = "../data/lista-figuras-2.json"; //verificar error de carga de figuras
let alertAñadirConjuntoDeFiguras1 = document.getElementById("alert-agregar-conjunto-figuras-1");
let alertAñadirConjuntoDeFiguras2 = document.getElementById("alert-agregar-conjunto-figuras-2");
function agregarConjuntosDeFiguras(listaFiguras, listaFigurasAñadir) {
    const FigurasParaAgregar = listaFigurasAñadir.map(
        (figura) => new Figura2D(figura.nombre, figura.area, figura.unidad, figura.color, figura.cantidad),
    ); //por cada elemento de la listaFigurasAñadir lo convierte en un objeto Figura2D y lo guardo en un array
    agregarFigura(listaFiguras, ...FigurasParaAgregar); //ese array lo paso elemento por elemento y lo agrega
} //carga a la listaFiguras los datos de la listaFigurasAñadir
let btnAgregarFigura1 = document.getElementById("btn-agregar-figura-1");
async function obtenerListaFiguras(listaFiguras, URL, textoMensaje) {
    textoMensaje.textContent = "[?] Agregando figuras...";
    try {
        const response = await fetch(URL);
        const data = await response.json();
        agregarConjuntosDeFiguras(listaFiguras, data);
        setTimeout(() => {
            textoMensaje.textContent = "[O] Se agregaron las figuras!";
            alertMensaje("Se agregaron las figuras del conjunto", "success");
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
btnAgregarFigura1.onclick = () => {
    obtenerListaFiguras(listaFiguras, urlListaFiguras1, alertAñadirConjuntoDeFiguras1);
}; //al hacer click carga figuras
let btnAgregarFigura2 = document.getElementById("btn-agregar-figura-2");
btnAgregarFigura2.onclick = () => {
    obtenerListaFiguras(listaFiguras, urlListaFiguras2, alertAñadirConjuntoDeFiguras2);
}; //al hacer click carga figuras

//BOTON DE AGREGAR CIRCULO
let inputRadioCirculo = document.getElementById("input-radio-circulo");
let btnAgregarCirculo = document.getElementById("btn-agregar-circulo");
btnAgregarCirculo.onclick = () => {
    let radio = Number(inputRadioCirculo.value);
    if (!esNumeroMayorACero(radio)) {
        alertMensaje("El radio debe ser un numero mayor a 0", "warning");
    } else {
        const areaCirculo = pi * radio ** 2;
        const nuevaFigura = new Figura2D("circulo", areaCirculo, unidadPorDefecto, obtenerColor("circulo"));
        agregarFigura(listaFiguras, nuevaFigura);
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
        agregarFigura(listaFiguras, new Figura2D("cuadrado", lado ** 2, unidadPorDefecto, obtenerColor("cuadrado")));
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
        agregarFigura(listaFiguras, new Figura2D("rectangulo", base * altura, unidadPorDefecto, obtenerColor("rectangulo")));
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
        agregarFigura(listaFiguras, new Figura2D("personalizado", area, unidadPorDefecto, obtenerColor("personalizado")));
        alertMensaje("Se agrego el area personalizada a la lista de figuras");
        inputAreaPersonalizada.value = "";
    }
};

let contenedorFigurasArmadas = document.getElementById("contenedor-figuras-armadas");
function agregarFiguraArmada(figurasArmadas) {
    let botonAgregarFiguraArmada = document.querySelectorAll(".btn-agregar-figura-armada");
    botonAgregarFiguraArmada.forEach((boton) => {
        boton.onclick = (e) => {
            const figuraID = parseInt(e.currentTarget.id.split("-")[3]);
            const figura = figurasArmadas.find((figura) => figura.id == figuraID);
            const nuevaFigura = new Figura2D(figura.nombre, figura.area, figura.unidad, figura.color, figura.cantidad);
            agregarFigura(listaFiguras, nuevaFigura);
            guardarLista();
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
                                    <h3>Figura: ${figura.nombre} de area ${figura.area} ${figura.unidad}</h3>
                                    <button class="btn boton-personal btn-agregar-figura-armada" id="btn-agregar-figura-${figura.id}">Agregar Figura</button>
                                </div>
                            </article>`;
        contenedorFigurasArmadas.appendChild(card);
    });
    agregarFiguraArmada(listaFigurasArmadas);
}
async function cargarFigurasArmadas() {
    try {
        const response = await fetch("../data/figuras-armadas.json");
        const data = await response.json();
        renderFigurasArmadas(data);
    } catch (error) {
        console.error("Error al cargar las figuras armadas:", error);
    }
} //agrega figuras desde un json interno, y las muestra en un contenedor
cargarFigurasArmadas(); //y da opcion para agregarlas a la lista (2da forma de agregar figura)
