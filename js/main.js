const pi = 3.14;
const unidadCM = "cm^2";
const unidadM = "m^2";
const unidadPorDefecto = unidadCM;
const intervaloRecordatorio = 30 * 1000; //intervalo de mensajes cada 30seg
//const intervaloRecordatorio = 5000; //test intervalo 5 segundos

class Producto {
    static id = 0;
    /*constructor(nombre, area, unidad, color, cantidad = 1) {*/
    constructor(nombre, categoria, precio, moneda, cantidad = 1) {
        this.id = ++Producto.id;
        this.nombre = nombre;
        this.categoria = categoria; //color
        this.precio = precio; //area
        this.moneda = moneda; //unidad
        this.cantidad = cantidad;
    }
}

const esNumeroMayorACero = (numero = 0) => !isNaN(numero) && numero > 0; //comprueba si el valor ingresado es un numero mayor a 0

let listaProductos = JSON.parse(localStorage.getItem("lista-productos")) || []; //si hay algo en el storage lo asigna a la lista

listaProductos.length > 0 && (Producto.id = listaProductos[listaProductos.length - 1].id); //conservo el ultimo id de la lista, los ID son unicos solo para los guardados

const guardarLista = () => localStorage.setItem("lista-productos", JSON.stringify(listaProductos));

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
