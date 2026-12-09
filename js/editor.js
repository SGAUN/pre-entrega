function mostrarRecordatorioEditor() {
    setInterval(() => {
        Toastify({
            text: "Tip: Para añadir mas figuras, entra a la pestaña [Operaciones]",
            duration: 8000,
            gravity: "bottom",
            position: "left",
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
    }, intervaloRecordatorio);
}

mostrarRecordatorioEditor();

//MENSAJES DE ALERT PARA CADA SECCION
let alertVisualizacionYFiltros = document.getElementById("alert-visualizacion-y-filtros");
let alertEdicionYEliminacion = document.getElementById("alert-edicion-y-eliminacion");
let alertTablaFiguras = document.getElementById("alert-tabla-figuras");
function limpiarAlerts() {
    alertVisualizacionYFiltros.textContent = "";
    alertEdicionYEliminacion.textContent = "";
    alertTablaFiguras.textContent = "";
} //funcion para limpiar los mensaje de alert

//CUERPO DE LA TABLA Y SPAN DEL AREA TOTAL
//BOTONES DE ORDENAR Y VER LISTA
let cuerpoTablaFiguras = document.getElementById("cuerpo-tabla-figuras");
let spanAreaTotal = document.getElementById("span-area-total");
let btnVerLista = document.getElementById("btn-ver-lista");
let btnOrdenarAsc = document.getElementById("btn-ordenar-asc");
let btnOrdenarDesc = document.getElementById("btn-ordenar-desc");
function vincularBotonesEliminarEnTabla(listaFiguras) {
    let botonEliminar = document.querySelectorAll(".boton-eliminar-tabla");
    botonEliminar.forEach((boton) => {
        boton.onclick = (e) => {
            limpiarAlerts();
            const botonId = e.currentTarget.id;
            const indice = parseInt(botonId.split("-")[1]);
            const figuraSeleccionada = listaFiguras[indice];

            if (figuraSeleccionada.cantidad > 1) {
                figuraSeleccionada.cantidad -= 1;
                alertMensajeCorto("Se elimino una unidad de la figura seleccionada", "right", "top");
            } else {
                listaFiguras.splice(indice, 1);
                alertMensajeCorto("Se elimino la figura seleccionada de la lista de figuras", "right", "top");
            }
            actualizarTablaYTotal(listaFiguras, false); //actualizo la tabla y el area total sin animacion
        };
    });
}
const buscarBotonActivo = (listaBotones) => listaBotones.find((boton) => boton.classList.contains("activo")) || null; //busca el boton activo de una lista de botones y lo devuelve

function dibujarTablaFiguras(listaProductos, esListaOriginal = true) {
    cuerpoTablaFiguras.innerHTML = "";
    let totalCarrito = 0;
    let monedaTotal = listaProductos[0]?.moneda ?? "ARS";
    let copiaListaProductos = [...listaProductos]; //no quiero modificar la lista original

    let botonActivo = buscarBotonActivo([btnVerLista, btnOrdenarAsc, btnOrdenarDesc]);
    botonActivo == btnOrdenarAsc && (copiaListaProductos = listaProductos.toSorted((a, b) => a.precio - b.precio)); //muestra la lista segun
    botonActivo == btnOrdenarDesc && (copiaListaProductos = listaProductos.toSorted((a, b) => b.precio - a.precio)); //el boton seleccionado de orden

    copiaListaProductos.forEach((producto) => {
        let indiceOriginal = listaProductos.indexOf(producto); //busca el indice real de la lista original
        let { id, nombre, categoria, precio, moneda, cantidad } = producto; //destructuring
        let subTotal = cantidad * precio;
        totalCarrito += subTotal;
        let fila = document.createElement("tr");
        fila.innerHTML = `  <td><button class="boton-eliminar-tabla" id="figura-${indiceOriginal}">Eliminar</button></td>
                            <td>${indiceOriginal}</td>
                            <td>${id}</td>
                            <td>${nombre}</td>
                            <td>${categoria}</td>
                            <td>${cantidad}</td>
                            <td>${precio.toFixed(2)} ${moneda}</td>
                            <td>${subTotal.toFixed(2)} ${moneda}</td>`;
        cuerpoTablaFiguras.appendChild(fila);
    });
    spanAreaTotal.textContent = `${totalCarrito.toFixed(2)} ${monedaTotal}`;
    esListaOriginal && guardarLista(); //solo lo guardo si "listaProductos" es la lista original
    vincularBotonesEliminarEnTabla(listaProductos); //le doy funcion a los botones de eliminar de la tabla
    alertTablaFiguras.textContent = "";
}
function actualizarTablaYTotal(listaFiguras, animarCarga = true, esListaOriginal = true) {
    if (!animarCarga) {
        dibujarTablaFiguras(listaFiguras, esListaOriginal);
    } else {
        alertTablaFiguras.textContent = "Cargando la tabla de figuras...";
        cuerpoTablaFiguras.innerHTML = "";
        setTimeout(() => {
            dibujarTablaFiguras(listaFiguras, esListaOriginal);
        }, 1000); //la tabla se muestra 1seg despues
    }
} //actualiza la tabla y el area total segun la lista de figuras
function activarBoton(botonSeleccionado) {
    const listaBotones = [btnVerLista, btnOrdenarAsc, btnOrdenarDesc];
    listaBotones.forEach((boton) => boton.classList.remove("activo")); //elimino la clase "activo" de todos los botones
    botonSeleccionado.classList.add("activo");
} //primero quito la clase "activo" de los 3 botones y luego al botonSeleccionado le agregar el "activo"
btnVerLista.onclick = () => {
    limpiarAlerts();
    activarBoton(btnVerLista);
    actualizarTablaYTotal(listaFiguras, false);
    alertVisualizacionYFiltros.textContent = "Se muestra la lista de figuras en el orden en que fueron agregadas";
};
btnOrdenarAsc.onclick = () => {
    limpiarAlerts();
    activarBoton(btnOrdenarAsc);
    actualizarTablaYTotal(listaFiguras, false);
    alertVisualizacionYFiltros.textContent = "Se muestra la lista de figuras ordenadas de forma ascendente por area";
};
btnOrdenarDesc.onclick = () => {
    limpiarAlerts();
    activarBoton(btnOrdenarDesc);
    actualizarTablaYTotal(listaFiguras, false);
    alertVisualizacionYFiltros.textContent = "Se muestra la lista de figuras ordenadas de forma descendente por area";
};

//BOTON BUSCAR POR ID
let inputBuscarID = document.getElementById("input-buscar-id");
let btnBuscarID = document.getElementById("btn-buscar-id");
btnBuscarID.onclick = () => {
    limpiarAlerts();
    let idBuscado = parseInt(inputBuscarID.value);
    if (listaFiguras.length == 0) {
        alertMensaje("La lista de figuras esta vacia", "error");
    } else if (isNaN(idBuscado) || idBuscado < 0) {
        alertMensaje("El ID debe ser un numero mayor o igual a 0", "warning");
        inputBuscarID.value = "";
    } else {
        const figuraEncontrada = listaFiguras.find((figura) => figura.id == idBuscado);
        if (figuraEncontrada) {
            cuerpoTablaFiguras.innerHTML = "";
            actualizarTablaYTotal([figuraEncontrada], true, false); //evito que se guarde/actualice la lista al mostrar la figura encontrada
            alertMensaje("Se encontro la figura con el ID buscado");
        } else {
            actualizarTablaYTotal(listaFiguras);
            alertMensaje("Figura no encontrada con ese ID", "info");
        }
        inputBuscarID.value = "";
    }
};

//BOTON BUSCAR POR AREA
let inputBuscarArea = document.getElementById("input-buscar-area");
let btnBuscarArea = document.getElementById("btn-buscar-area");
btnBuscarArea.onclick = () => {
    limpiarAlerts();
    let areaBuscada = parseFloat(inputBuscarArea.value);
    if (listaFiguras.length == 0) {
        alertMensaje("La lista de figuras esta vacia", "error");
    } else if (!esNumeroMayorACero(areaBuscada)) {
        alertMensaje("El area debe ser un numero mayor a 0", "warning");
    } else {
        const figurasEncontradas = listaFiguras.filter((figura) => figura.area == areaBuscada);
        if (figurasEncontradas.length > 0) {
            cuerpoTablaFiguras.innerHTML = "";
            actualizarTablaYTotal(figurasEncontradas, true, false); //evito que se guarde/actualice la lista al mostrar las areas
            alertMensaje("Se muestran la lista de figuras con el area buscada");
        } else {
            actualizarTablaYTotal(listaFiguras);
            alertMensaje("No se encontraron figuras con esa area", "info");
        }
        inputBuscarArea.value = "";
    }
};

//BOTON BORRAR PRIMERA FIGURA
let btnBorrarPrimeraFigura = document.getElementById("btn-borrar-primera");
btnBorrarPrimeraFigura.onclick = () => {
    limpiarAlerts();
    if (listaFiguras.length === 0) {
        alertMensaje("La lista de figuras esta vacia", "error");
    } else {
        listaFiguras.shift();
        actualizarTablaYTotal(listaFiguras);
        alertMensajeCorto("Se borro la primera figura de la lista", "right", "top");
    }
};

//BOTON BORRAR ULTIMA FIGURA
let btnBorrarUltimaFigura = document.getElementById("btn-borrar-ultima");
btnBorrarUltimaFigura.onclick = () => {
    limpiarAlerts();
    if (listaFiguras.length === 0) {
        alertMensaje("La lista de figuras esta vacia", "error");
    } else {
        listaFiguras.pop();
        actualizarTablaYTotal(listaFiguras);
        alertMensajeCorto("Se borro la ultima figura de la lista", "right", "top");
    }
};

//BOTON BORRAR FIGURA POR INDICE
let inputBorrarIndice = document.getElementById("input-indice-borrar");
let btnBorrarIndice = document.getElementById("btn-borrar-indice");
btnBorrarIndice.onclick = () => {
    limpiarAlerts();
    let indiceBorrar = parseInt(inputBorrarIndice.value);
    if (listaFiguras.length == 0) {
        alertMensaje("La lista de figuras esta vacia", "error");
    } else if (indiceBorrar >= listaFiguras.length || isNaN(indiceBorrar) || indiceBorrar < 0) {
        alertMensaje("El indice debe ser un numero entero positivo menor al tamaño de la lista", "warning");
        inputBorrarIndice.value = "";
    } else {
        listaFiguras.splice(indiceBorrar, 1)[0];
        actualizarTablaYTotal(listaFiguras);
        inputBorrarIndice.value = "";
        alertMensajeCorto("Se borro la figura del indice ingresado", "right", "top");
    }
};

const esIndiceValido = (indice, tamañoLista) => indice >= tamañoLista || isNaN(indice) || indice < 0;

//BOTON REEMPLAZAR FIGURA POR INDICE
let inputReemplazarIndice = document.getElementById("input-indice-reemplazar");
let inputReemplazarArea = document.getElementById("input-nuevo-valor-area");
let inputReemplazarCantidad = document.getElementById("input-nuevo-valor-cantidad");
let btnReemplazarFigura = document.getElementById("btn-reemplazar");
btnReemplazarFigura.onclick = () => {
    limpiarAlerts();
    let indiceReemplazar = parseInt(inputReemplazarIndice.value);
    let nuevaArea = parseFloat(inputReemplazarArea.value);
    let nuevaCantidad = Number(inputReemplazarCantidad.value);

    if (listaFiguras.length == 0) {
        alertMensaje("La lista de figuras esta vacia", "error");
    } else if (
        !esNumeroMayorACero(nuevaArea) ||
        !esNumeroMayorACero(nuevaCantidad) ||
        esIndiceValido(indiceReemplazar, listaFiguras.length)
    ) {
        alertMensaje("El indice, area o la cantidad deben ser un numero mayor a 0", "warning");
    } else {
        listaFiguras[indiceReemplazar].area = nuevaArea;
        listaFiguras[indiceReemplazar].cantidad = nuevaCantidad;
        actualizarTablaYTotal(listaFiguras);
        inputReemplazarIndice.value = "";
        inputReemplazarArea.value = "";
        inputReemplazarCantidad.value = "";
        alertMensaje("Se reemplazo el area y la cantidad de la figura del indice ingresado");
    }
};

//BOTON CONVERTIR AREA DE FIGURA A METROS
let inputConvertirIndice = document.getElementById("input-indice-convertir");
let btnConvertirAMetros = document.getElementById("btn-convertir-a-metros");
let btnConvertirACentimetros = document.getElementById("btn-convertir-a-cm");

function convertirAreaFigura(indice, unidadDestino, factor) {
    const figura = listaFiguras[indice];
    if (figura.unidad === unidadDestino) {
        alertMensaje(`La figura ya está en ${unidadDestino}`, "warning");
    } else {
        figura.area = figura.area * factor;
        figura.unidad = unidadDestino;
        guardarLista();
        actualizarTablaYTotal(listaFiguras);
        inputConvertirIndice.value = "";
        alertMensaje(`Se convirtió el área de la figura del índice a ${unidadDestino}`);
    }
}
btnConvertirAMetros.onclick = () => {
    let indiceConvertir = parseInt(inputConvertirIndice.value);
    if (listaFiguras.length == 0) {
        alertMensaje("La lista de figuras esta vacia", "error");
    } else if (esIndiceValido(indiceConvertir, listaFiguras.length)) {
        alertMensaje("El indice debe ser un numero entero positivo menor al tamaño de la lista", "warning");
    } else {
        convertirAreaFigura(indiceConvertir, unidadM, 1 / 10000);
    }
};
btnConvertirACentimetros.onclick = () => {
    let indiceConvertir = parseInt(inputConvertirIndice.value);
    if (listaFiguras.length == 0) {
        alertMensaje("La lista de figuras esta vacia", "error");
    } else if (esIndiceValido(indiceConvertir, listaFiguras.length)) {
        alertMensaje("El indice debe ser un numero entero positivo menor al tamaño de la lista", "warning");
    } else {
        convertirAreaFigura(indiceConvertir, unidadPorDefecto, 10000);
    }
};

//BOTON ELIMINAR TODA LA LISTA
let btnBorrarLista = document.getElementById("btn-borrar-lista");
let labelBorrar = document.getElementById("label-borrar");
btnBorrarLista.onclick = () => {
    limpiarAlerts();

    if (listaFiguras.length === 0) {
        alertMensaje("La lista de figuras ya esta vacia", "warning");
    } else if (!btnBorrarLista.classList.contains("boton-personal-rojo")) {
        btnBorrarLista.classList.remove("boton-personal"); //primer click
        btnBorrarLista.classList.add("boton-personal-rojo");
        labelBorrar.textContent = "¿Esta seguro?";
        alertTablaFiguras.textContent = "Presione nuevamente el boton para confirmar el borrado total";
    } else {
        listaFiguras = [];
        localStorage.removeItem("lista-figuras");
        actualizarTablaYTotal(listaFiguras);

        btnBorrarLista.classList.remove("boton-personal-rojo");
        btnBorrarLista.classList.add("boton-personal");
        btnBorrarLista.textContent = "Eliminar";

        labelBorrar.textContent = "Borrar lista";
        alertTablaFiguras.textContent = "Se borraron todas las figuras de la lista";
        alertMensaje("Se borraron todas las figuras de la lista");
    }
};

actualizarTablaYTotal(listaProductos); //al cargar la pagina muestro la lista de figuras
