const pi = 3.14;
const unidadCM = "cm^2";
const unidadM = "m^2";
const unidadPorDefecto = unidadCM;
const intervaloRecordatorio = 30 * 1000; //intervalo de mensajes cada 30seg
//const intervaloRecordatorio = 5000; //test intervalo 5 segundos

class Figura2D {
    static id = 0;
    constructor(nombre, area, unidad, color, cantidad = 1) {
        this.id = ++Figura2D.id;
        this.nombre = nombre;
        this.area = area;
        this.unidad = unidad;
        this.color = color;
        this.cantidad = cantidad;
    }
}

const esNumeroMayorACero = (numero = 0) => !isNaN(numero) && numero > 0; //comprueba si el valor ingresado es un numero mayor a 0

function obtenerColor(nombreFigura) {
    const colores = {
        circulo: "rojo",
        cuadrado: "verde",
        rectangulo: "azul",
    }; //objeto Colores
    return colores[nombreFigura] || "blanco"; //notacion corchete: objetoColores[propiedad]
} //retorna un color segun el nombre de una figura, codigo colores: rojo verde y azul se usa para areas calculadas por el simulador y sin modificar, elcolor blanco para otro caso

let listaFiguras = JSON.parse(localStorage.getItem("lista-figuras")) || []; //si hay algo en el storage lo asigna a la lista

listaFiguras.length > 0 && (Figura2D.id = listaFiguras[listaFiguras.length - 1].id); //conservo el ultimo id de la lista, los ID son unicos solo para los guardados

const guardarLista = () => localStorage.setItem("lista-figuras", JSON.stringify(listaFiguras));

function alertMensajeCorto(mensaje, posX, posY, tiempoRetraso = 0) {
    setTimeout(() => {
        Toastify({
            text: mensaje,
            duration: 3 * 1000,
            position: posX,
            gravity: posY,
            close: true,
            stopOnFocus: true,
            style: {
                background: "#1a2638",
                color: "#f9ca24",
                textDecoration: "underline",
                border: "2px solid transparent",
                borderImage: "linear-gradient(90deg, #7cff44, #66fcf1) 1",
            },
        }).showToast();
    }, tiempoRetraso);
}
alertMensajeCorto("Simulador de areas listo", "left", "bottom", 1000); //mensaje de alerta al iniciar el simulador

function alertMensaje(mensaje, icono = "success") {
    let tiempo = icono == "success" ? 1500 : 2500;
    Swal.fire({
        text: mensaje,
        icon: icono,
        timer: tiempo,
        timerProgressBar: true,
        showConfirmButton: false, //sin boton
        customClass: {
            popup: "swal-contenedor", //caja de la alerta
            htmlContainer: "swal-texto-contenedor", //texto del mensaje
            timerProgressBar: "swal-barra-progreso", //barra de progreso
        },
    });
    return icono == "success" ? true : false;
}
