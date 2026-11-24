const imageneFiguraCirculo = "../assets/img/circulo-rojo.png";
const imageneFiguraCuadrado = "../assets/img/cuadrado-verde.png";
const imageneFiguraRectangulo = "../assets/img/rectangulo-azul.png";
const tiempoMaximoDeEspera = 4000; //tiempo maximo de espera para agregar figuras a la lista

let listaFigurasArmadas = [
    {
        id: 101,
        nombre: "circulo",
        area: 1,
        unidad: unidadPorDefecto,
        color: "rojo",
        cantidad: 1,
    },
    {
        id: 100,
        nombre: "cuadrado",
        area: 1,
        unidad: unidadPorDefecto,
        color: "rojo",
        cantidad: 1,
    },
    {
        id: 102,
        nombre: "rectangulo",
        area: 1,
        unidad: unidadPorDefecto,
        color: "verde",
        cantidad: 1,
    },
    {
        id: 104,
        nombre: "circulo",
        area: 10,
        unidad: unidadPorDefecto,
        color: "rojo",
        cantidad: 1,
    },
    {
        id: 103,
        nombre: "cuadrado",
        area: 10,
        unidad: unidadPorDefecto,
        color: "azul",
        cantidad: 1,
    },

    {
        id: 105,
        nombre: "rectangulo",
        area: 10,
        unidad: unidadPorDefecto,
        color: "verde",
        cantidad: 1,
    },
];

let listaFigurasConjunto1 = [
    {
        id: 201,
        nombre: "circulo",
        area: pi * 10 ** 2, //radio 10
        unidad: unidadPorDefecto,
        color: "azul",
        cantidad: 2,
    },
    {
        id: 202,
        nombre: "rectangulo",
        area: 10 * 20, //base 10, altura 20
        unidad: unidadPorDefecto,
        color: "verde",
        cantidad: 1,
    },
];

let listaFigurasConjunto2 = [
    {
        id: 203,
        nombre: "cuadrado",
        area: 2 ** 2, //lado 2
        unidad: unidadPorDefecto,
        color: "rojo",
        cantidad: 4,
    },
    {
        id: 204,
        nombre: "circulo",
        area: pi * 4 ** 2, //radio 4
        unidad: unidadPorDefecto,
        color: "azul",
        cantidad: 2,
    },
];

//MENSAJES DE ALERT PARA CADA SECCION
let alertAñadirConjuntoDeFiguras1 = document.getElementById("alert-agregar-conjunto-figuras-1");
let alertAñadirConjuntoDeFiguras2 = document.getElementById("alert-agregar-conjunto-figuras-2");
let alertAñadirFigurasIndividuales = document.getElementById("alert-añadir-figuras-individuales");
let alertAgregarFigurasArmadas = document.getElementById("alert-agregar-figuras-armadas");
function limpiarAlerts() {
    alertAñadirFigurasIndividuales.textContent = "";
    alertAgregarFigurasArmadas.textContent = "";
} //funcion para limpiar los mensaje de alert

const sonIguales2Figuras = (figura1, figura2) =>
    `${figura1.nombre}|${figura1.area}|${figura1.unidad}|${figura1.color}` ==
    `${figura2.nombre}|${figura2.area}|${figura2.unidad}|${figura2.color}`; //compara si 2 figuras son iguales

function agregarFigura(listaFiguras, ...nuevasFiguras) {
    nuevasFiguras.forEach((nuevaFigura) => {
        let figuraExistente = listaFiguras.find((figuraEnLista) => sonIguales2Figuras(figuraEnLista, nuevaFigura));
        figuraExistente ? (figuraExistente.cantidad += nuevaFigura.cantidad) : listaFiguras.push(nuevaFigura);
    });
} //agrega una o varias figuras a la lista, y si existe aumenta la cantidad

//BOTON DE AGREGAR FIGURA 1 y 2
function agregarConjuntosDeFiguras(listaFiguras, listaFigurasAñadir) {
    const FigurasParaAgregar = listaFigurasAñadir.map(
        (figura) => new Figura2D(figura.nombre, figura.area, figura.unidad, figura.color, figura.cantidad),
    ); //por cada elemento de la listaFigurasAñadir lo convierte en un objeto Figura2D y lo guardo en un array
    agregarFigura(listaFiguras, ...FigurasParaAgregar); //ese array lo paso elemento por elemento y lo agrega
} //carga a la listaFiguras los datos de la listaFigurasAñadir
function añadirFigurasEnBaseDeDatos(listaFiguras, listaFigurasAñadir, alertMensaje, tiempoEspera = 1000) {
    return new Promise((resolve, reject) => {
        alertMensaje.textContent = "[?] Agregando figuras..."; //mensaje inicial
        if (tiempoEspera > tiempoMaximoDeEspera) {
            setTimeout(() => {
                reject("[X] Error base de datos caida"); //si tarda 5seg termina con error
            }, tiempoMaximoDeEspera); //tiempo maximo de 2seg
        } else {
            setTimeout(() => {
                agregarConjuntosDeFiguras(listaFiguras, listaFigurasAñadir);
                guardarLista();
                alertMensaje.textContent = "[O] Se agregaron las figuras!!!";
            }, tiempoEspera); //tras "tiempoEspera" se agregan muestra mensaje y agrega las figuras

            setTimeout(() => {
                resolve("[O] Figuras disponibles"); //resuelve la promesa despues de 3 seg
            }, tiempoEspera + 2000); //da 2seg para leer mensaje y luego vuelve al estado inicial
        }
    }); //simulo que tarda un tiempo en agregar la figura a la lista
}
let btnAgregarFigura1 = document.getElementById("btn-agregar-figura-1");
btnAgregarFigura1.onclick = () => {
    limpiarAlerts();
    añadirFigurasEnBaseDeDatos(listaFiguras, listaFigurasConjunto1, alertAñadirConjuntoDeFiguras1)
        .then((data) => {
            alertAñadirConjuntoDeFiguras1.textContent = data;
        })
        .catch((error) => {
            alertAñadirConjuntoDeFiguras1.textContent = error;
        });
}; //al hacer click carga figuras
let btnAgregarFigura2 = document.getElementById("btn-agregar-figura-2");
btnAgregarFigura2.onclick = () => {
    limpiarAlerts();
    añadirFigurasEnBaseDeDatos(listaFiguras, listaFigurasConjunto2, alertAñadirConjuntoDeFiguras2, 5000) //tarda 5seg en agregar
        .then((data) => {
            alertAñadirConjuntoDeFiguras2.textContent = data;
        })
        .catch((error) => {
            alertAñadirConjuntoDeFiguras2.textContent = error;
        });
}; //al hacer click carga figuras

//BOTON DE AGREGAR CIRCULO
let inputRadioCirculo = document.getElementById("input-radio-circulo");
let btnAgregarCirculo = document.getElementById("btn-agregar-circulo");
btnAgregarCirculo.onclick = () => {
    limpiarAlerts();
    let radio = Number(inputRadioCirculo.value);
    if (!esNumeroMayorACero(radio)) {
        alertAñadirFigurasIndividuales.textContent = "El radio debe ser un numero mayor a 0";
    } else {
        const areaCirculo = pi * radio ** 2;
        const nuevaFigura = new Figura2D("circulo", areaCirculo, unidadPorDefecto, obtenerColor("circulo"));
        agregarFigura(listaFiguras, nuevaFigura);
        inputRadioCirculo.value = "";
        alertAñadirFigurasIndividuales.textContent = "Se agrego un circulo a la lista de figuras";
        guardarLista();
    }
};

//BOTON DE AGREGAR CUADRADO
let inputLadoCuadrado = document.getElementById("input-lado-cuadrado");
let btnAgregarCuadrado = document.getElementById("btn-agregar-cuadrado");
btnAgregarCuadrado.onclick = () => {
    limpiarAlerts();
    let lado = Number(inputLadoCuadrado.value);
    if (!esNumeroMayorACero(lado)) {
        alertAñadirFigurasIndividuales.textContent = "El lado del cuadrado debe ser un numero mayor a 0";
    } else {
        const areaCuadrado = lado ** 2;
        const nuevaFigura = new Figura2D("cuadrado", areaCuadrado, unidadPorDefecto, obtenerColor("cuadrado"));
        agregarFigura(listaFiguras, nuevaFigura);
        inputLadoCuadrado.value = "";
        alertAñadirFigurasIndividuales.textContent = "Se agrego un cuadrado a la lista de figuras";
        guardarLista();
    }
};

//BOTON DE AGREGAR RECTANGULO
let inputBaseRectangulo = document.getElementById("input-base-rectangulo");
let inputAlturaRectangulo = document.getElementById("input-altura-rectangulo");
let btnAgregarRectangulo = document.getElementById("btn-agregar-rectangulo");
btnAgregarRectangulo.onclick = () => {
    limpiarAlerts();
    let base = Number(inputBaseRectangulo.value);
    let altura = Number(inputAlturaRectangulo.value);
    if (!esNumeroMayorACero(base)) {
        alertAñadirFigurasIndividuales.textContent = "La base del rectangulo debe ser un numero mayor a 0";
    } else if (!esNumeroMayorACero(altura)) {
        alertAñadirFigurasIndividuales.textContent = "La altura del rectangulo debe ser un numero mayor a 0";
    } else {
        const areaRectangulo = base * altura;
        const nuevaFigura = new Figura2D("rectangulo", areaRectangulo, unidadPorDefecto, obtenerColor("rectangulo"));
        agregarFigura(listaFiguras, nuevaFigura);
        inputBaseRectangulo.value = "";
        inputAlturaRectangulo.value = "";
        alertAñadirFigurasIndividuales.textContent = "Se agrego un rectangulo a la lista de figuras";
        guardarLista();
    }
};

//BOTON DE AGREGAR AREA PERSONALIZADA
let inputAreaPersonalizada = document.getElementById("input-area-personalizada");
let btnAreaPersonalizado = document.getElementById("btn-area-personalizada");
btnAreaPersonalizado.onclick = () => {
    limpiarAlerts();
    let area = Number(inputAreaPersonalizada.value);
    if (!esNumeroMayorACero(area)) {
        alertAñadirFigurasIndividuales.textContent = "El area personalizada debe ser un numero mayor a 0";
    } else {
        const nuevaFigura = new Figura2D("personalizado", area, unidadPorDefecto, "blanco");
        agregarFigura(listaFiguras, nuevaFigura);
        inputAreaPersonalizada.value = "";
        alertAñadirFigurasIndividuales.textContent = "Se agrego el area personalizada a la lista de figuras";
        guardarLista();
    }
};

//FUNCIONES PARA AGREGAR FIGURAS ARMADAS
function obtenerImagenFigura(nombreFigura) {
    const imagenes = {
        circulo: imageneFiguraCirculo,
        cuadrado: imageneFiguraCuadrado,
        rectangulo: imageneFiguraRectangulo,
    };
    return imagenes[nombreFigura];
}

let contenedorFigurasArmadas = document.getElementById("contenedor-figuras-armadas");
function agregarFiguraArmada(figurasArmadas) {
    let botonAgregarFiguraArmada = document.querySelectorAll(".btn-agregar-figura-armada");
    botonAgregarFiguraArmada.forEach((boton) => {
        boton.onclick = (e) => {
            limpiarAlerts();
            const figuraID = parseInt(e.currentTarget.id.split("-")[3]);
            const figura = figurasArmadas.find((figura) => figura.id == figuraID);
            const nuevaFigura = new Figura2D(figura.nombre, figura.area, figura.unidad, figura.color, figura.cantidad);
            agregarFigura(listaFiguras, nuevaFigura);
            guardarLista();
            alertAgregarFigurasArmadas.textContent = `Se agrego una figuraa la lista de figuras`;
        };
    });
}
function renderFigurasArmadas(listaFigurasArmadas) {
    listaFigurasArmadas.forEach((figura) => {
        const card = document.createElement("div");
        card.className = "col-xl-6 celda-grilla";
        card.innerHTML = `  <article class="card bg-oscuro">
                                <img src="${obtenerImagenFigura(figura.nombre)}" class="estilo-modos-img"/>
                                <div class="card-body">
                                    <h3>Figura: ${figura.nombre} de area ${figura.area} ${figura.unidad}</h3>
                                    <button class="btn boton-personal btn-agregar-figura-armada" id="btn-agregar-figura-${figura.id}">Agregar Figura</button>
                                </div>
                            </article>`;
        contenedorFigurasArmadas.appendChild(card);
    });
    agregarFiguraArmada(listaFigurasArmadas);
}
renderFigurasArmadas(listaFigurasArmadas);
