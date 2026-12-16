function mostrarRecordatorioCarrito() {
    setInterval(() => {
        Toastify({
            text: "Tip: Para añadir mas productos, entra a la pestaña [Catalogo]",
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

mostrarRecordatorioCarrito();

//MENSAJES DE ALERT PARA CADA SECCION
let alertVisualizacionYFiltros = document.getElementById("alert-visualizacion-y-filtros");
let alertEdicionYEliminacion = document.getElementById("alert-edicion-y-eliminacion");
let alertTablaProductos = document.getElementById("alert-tabla-productos");
function limpiarAlerts() {
    alertVisualizacionYFiltros.textContent = "";
    alertEdicionYEliminacion.textContent = "";
    alertTablaProductos.textContent = "";
} //funcion para limpiar los mensaje de alert

//CUERPO DE LA TABLA Y SPAN DEL PRECIO TOTAL
//BOTONES DE ORDENAR Y VER LISTA
let cuerpoTablaProductos = document.getElementById("cuerpo-tabla-productos");
let spanPrecioTotal = document.getElementById("span-precio-total");
let btnVerLista = document.getElementById("btn-ver-lista");
let btnOrdenarAsc = document.getElementById("btn-ordenar-asc");
let btnOrdenarDesc = document.getElementById("btn-ordenar-desc");
function vincularBotonesEliminarEnTabla(listaProductos) {
    let botonesEliminar = document.querySelectorAll(".boton-eliminar-tabla");
    botonesEliminar.forEach((boton) => {
        boton.onclick = (e) => {
            limpiarAlerts();
            const botonId = e.currentTarget.id;
            const indice = parseInt(botonId.split("-")[1]);
            const productoSeleccionado = listaProductos[indice];

            if (productoSeleccionado.cantidad > 1) {
                productoSeleccionado.cantidad -= 1;
                alertMensajeCorto("Se elimino una unidad del producto seleccionado", "right", "top");
            } else {
                listaProductos.splice(indice, 1);
                alertMensajeCorto("Se elimino el producto seleccionado de la lista de productos", "right", "top");
            }
            actualizarTablaYTotal(listaProductos, false); //actualizo la tabla y el precio total sin animacion
        };
    });
}
const buscarBotonActivo = (listaBotones) => listaBotones.find((boton) => boton.classList.contains("activo")) || null; //busca el boton activo de una lista de botones y lo devuelve

function dibujarTablaProductos(listaProductos, esListaOriginal = true) {
    cuerpoTablaProductos.innerHTML = "";
    let totalCarrito = 0;
    let copiaListaProductos = [...listaProductos]; //no quiero modificar la lista original

    let botonActivo = buscarBotonActivo([btnVerLista, btnOrdenarAsc, btnOrdenarDesc]);
    const precioEnArs = (producto) => (producto.moneda == "USD" ? producto.precio * dolar : producto.precio);
    botonActivo == btnOrdenarAsc &&
        (copiaListaProductos = listaProductos.toSorted((a, b) => precioEnArs(a) - precioEnArs(b))); //muestra la lista segun
    botonActivo == btnOrdenarDesc &&
        (copiaListaProductos = listaProductos.toSorted((a, b) => precioEnArs(b) - precioEnArs(a))); //el boton seleccionado de orden

    copiaListaProductos.forEach((producto) => {
        const indiceOriginal = listaProductos.indexOf(producto); //busca el indice real de la lista original
        const { id, nombre, categoria, precio, moneda, cantidad } = producto; //destructuring
        let subTotal = cantidad * precio;

        let totalArs = subTotal;
        if (moneda == "USD") {
            totalArs = subTotal * dolar;
        }
        totalCarrito += totalArs;

        let fila = document.createElement("tr");
        fila.innerHTML = `  <td><button class="boton-eliminar-tabla" id="producto-${indiceOriginal}">Eliminar</button></td>
                            <td>${indiceOriginal}</td>
                            <td>${id}</td>
                            <td>${nombre}</td>
                            <td>${categoria}</td>
                            <td>${cantidad}</td>
                            <td>${precio.toFixed(2)} ${moneda}</td>
                            <td>${subTotal.toFixed(2)} ${moneda}</td>`;
        cuerpoTablaProductos.appendChild(fila);
    });
    spanPrecioTotal.textContent = `${totalCarrito.toFixed(0)} ARS`; //muestro el total en ARS
    esListaOriginal && guardarLista(); //solo lo guardo si "listaProductos" es la lista original
    vincularBotonesEliminarEnTabla(listaProductos); //le doy funcion a los botones de eliminar de la tabla
    alertTablaProductos.textContent = "";
}
function actualizarTablaYTotal(listaProductos, animarCarga = true, esListaOriginal = true) {
    if (!animarCarga) {
        dibujarTablaProductos(listaProductos, esListaOriginal);
    } else {
        alertTablaProductos.textContent = "Cargando la tabla de productos...";
        cuerpoTablaProductos.innerHTML = "";
        setTimeout(() => {
            dibujarTablaProductos(listaProductos, esListaOriginal);
        }, 1000); //la tabla se muestra 1seg despues
    }
} //actualiza la tabla y el precio total segun la lista de productos
actualizarTablaYTotal(listaProductos); //al cargar la pagina muestro la lista de productos
function activarBoton(botonSeleccionado) {
    const listaBotones = [btnVerLista, btnOrdenarAsc, btnOrdenarDesc];
    listaBotones.forEach((boton) => boton.classList.remove("activo")); //elimino la clase "activo" de todos los botones
    botonSeleccionado.classList.add("activo");
} //primero quito la clase "activo" de los 3 botones y luego al botonSeleccionado le agregar el "activo"
btnVerLista.onclick = () => {
    limpiarAlerts();
    activarBoton(btnVerLista);
    actualizarTablaYTotal(listaProductos, false);
    alertVisualizacionYFiltros.textContent = "Se muestra la lista de productos en el orden en que fueron agregadas";
};
btnOrdenarAsc.onclick = () => {
    limpiarAlerts();
    activarBoton(btnOrdenarAsc);
    actualizarTablaYTotal(listaProductos, false);
    alertVisualizacionYFiltros.textContent =
        "Se muestra la lista de productos ordenadas de forma ascendente por precio";
};
btnOrdenarDesc.onclick = () => {
    limpiarAlerts();
    activarBoton(btnOrdenarDesc);
    actualizarTablaYTotal(listaProductos, false);
    alertVisualizacionYFiltros.textContent =
        "Se muestra la lista de productos ordenadas de forma descendente por precio";
};

//BOTON BUSCAR POR ID
let inputBuscarID = document.getElementById("input-buscar-id");
let btnBuscarID = document.getElementById("btn-buscar-id");
btnBuscarID.onclick = () => {
    limpiarAlerts();
    let idBuscado = parseInt(inputBuscarID.value);
    if (listaProductos.length == 0) {
        alertMensaje("La lista de productos esta vacia", "error");
    } else if (isNaN(idBuscado) || idBuscado < 0) {
        alertMensaje("El ID debe ser un numero mayor o igual a 0", "warning");
        inputBuscarID.value = "";
    } else {
        const productoEncontrado = listaProductos.find((producto) => producto.id == idBuscado);
        if (productoEncontrado) {
            cuerpoTablaProductos.innerHTML = "";
            actualizarTablaYTotal([productoEncontrado], true, false); //evito que se guarde/actualice la lista al mostrar el producto encontrado
            alertMensaje("Se encontro el producto con el ID buscado");
        } else {
            actualizarTablaYTotal(listaProductos);
            alertMensaje("Producto no encontrado con ese ID", "info");
        }
        inputBuscarID.value = "";
    }
};

//BOTON BUSCAR POR PRECIO
let inputBuscarPrecio = document.getElementById("input-buscar-precio");
let btnBuscarPrecio = document.getElementById("btn-buscar-precio");
btnBuscarPrecio.onclick = () => {
    limpiarAlerts();
    let precioBuscado = parseFloat(inputBuscarPrecio.value);
    if (listaProductos.length == 0) {
        alertMensaje("La lista de productos esta vacia", "error");
    } else if (!esNumeroMayorACero(precioBuscado)) {
        alertMensaje("El precio debe ser un numero mayor a 0", "warning");
    } else {
        const productosEncontrados = listaProductos.filter((productos) => productos.precio == precioBuscado);
        if (productosEncontrados.length > 0) {
            cuerpoTablaProductos.innerHTML = "";
            actualizarTablaYTotal(productosEncontrados, true, false); //evito que se guarde/actualice la lista al mostrar los productos
            alertMensaje("Se muestran la lista de productos con el precio buscado");
        } else {
            actualizarTablaYTotal(listaProductos);
            alertMensaje("No se encontraron productos con ese precio", "info");
        }
        inputBuscarPrecio.value = "";
    }
};

//BOTON BORRAR PRIMER PRODUCTO
let btnBorrarPrimerProducto = document.getElementById("btn-borrar-primera");
btnBorrarPrimerProducto.onclick = () => {
    limpiarAlerts();
    if (listaProductos.length == 0) {
        alertMensaje("La lista de productos esta vacia", "error");
    } else {
        listaProductos.shift();
        actualizarTablaYTotal(listaProductos);
        alertMensajeCorto("Se borro el primer producto de la lista", "right", "top");
    }
};

//BOTON BORRAR ULTIMO PRODUCTO
let btnBorrarUltimoProducto = document.getElementById("btn-borrar-ultima");
btnBorrarUltimoProducto.onclick = () => {
    limpiarAlerts();
    if (listaProductos.length == 0) {
        alertMensaje("La lista de productos esta vacia", "error");
    } else {
        listaProductos.pop();
        actualizarTablaYTotal(listaProductos);
        alertMensajeCorto("Se borro el ultimo producto de la lista", "right", "top");
    }
};

//BOTON BORRAR PRODUCTO POR INDICE
let inputBorrarIndice = document.getElementById("input-indice-borrar");
let btnBorrarIndice = document.getElementById("btn-borrar-indice");
btnBorrarIndice.onclick = () => {
    limpiarAlerts();
    let indiceBorrar = parseInt(inputBorrarIndice.value);
    if (listaProductos.length == 0) {
        alertMensaje("La lista de productos esta vacia", "error");
    } else if (indiceBorrar >= listaProductos.length || isNaN(indiceBorrar) || indiceBorrar < 0) {
        alertMensaje("El indice debe ser un numero entero positivo menor al tamaño de la lista", "warning");
        inputBorrarIndice.value = "";
    } else {
        listaProductos.splice(indiceBorrar, 1)[0];
        actualizarTablaYTotal(listaProductos);
        inputBorrarIndice.value = "";
        alertMensajeCorto("Se borro el producto del indice ingresado", "right", "top");
    }
};

const esIndiceValido = (indice, tamañoLista) => indice >= tamañoLista || isNaN(indice) || indice < 0;

//BOTON REEMPLAZAR PRODUCTO POR INDICE
let inputIndiceEditar = document.getElementById("input-indice-editar");
let inputNuevoValorCantidad = document.getElementById("input-nuevo-valor-cantidad");
let btnReemplazarProducto = document.getElementById("btn-reemplazar");
btnReemplazarProducto.onclick = () => {
    limpiarAlerts();
    let indiceEditar = parseInt(inputIndiceEditar.value);
    let nuevaCantidad = Number(inputNuevoValorCantidad.value);

    if (listaProductos.length == 0) {
        alertMensaje("La lista de productos esta vacia", "error");
    } else if (!esNumeroMayorACero(nuevaCantidad) || esIndiceValido(indiceEditar, listaProductos.length)) {
        alertMensaje("El indice o la cantidad deben ser un numero mayor a 0", "warning");
    } else {
        listaProductos[indiceEditar].cantidad = nuevaCantidad;
        actualizarTablaYTotal(listaProductos);
        inputIndiceEditar.value = "";
        inputNuevoValorCantidad.value = "";
        alertMensaje("Se reemplazo la cantidad del producto seleccionado");
    }
};

//BOTON CONVERTIR PRECIO DE PRODUCTO A USD o ARS
let inputConvertirIndice = document.getElementById("input-indice-convertir");
let btnConvertirAARS = document.getElementById("btn-convertir-a-ars");
let btnConvertirAUSD = document.getElementById("btn-convertir-a-usd");
function convertirPrecioProducto(indice, unidadDestino, factor) {
    const producto = listaProductos[indice];
    if (producto.moneda == unidadDestino) {
        alertMensaje(`El producto ya está en ${unidadDestino}`, "warning");
    } else {
        producto.precio = producto.precio * factor;
        producto.moneda = unidadDestino;
        guardarLista();
        actualizarTablaYTotal(listaProductos);
        inputConvertirIndice.value = "";
        alertMensaje(`Se convirtió el precio del producto del índice a ${unidadDestino}`);
    }
}
btnConvertirAARS.onclick = () => {
    limpiarAlerts();
    let indiceConvertir = parseInt(inputConvertirIndice.value);
    if (listaProductos.length == 0) {
        alertMensaje("La lista de productos esta vacia", "error");
    } else if (esIndiceValido(indiceConvertir, listaProductos.length)) {
        alertMensaje("El indice debe ser un numero entero positivo menor al tamaño de la lista", "warning");
    } else {
        convertirPrecioProducto(indiceConvertir, monedaARS, dolar);
    }
};
btnConvertirAUSD.onclick = () => {
    limpiarAlerts();
    let indiceConvertir = parseInt(inputConvertirIndice.value);
    if (listaProductos.length == 0) {
        alertMensaje("La lista de productos esta vacia", "error");
    } else if (esIndiceValido(indiceConvertir, listaProductos.length)) {
        alertMensaje("El indice debe ser un numero entero positivo menor al tamaño de la lista", "warning");
    } else {
        convertirPrecioProducto(indiceConvertir, monedaUSD, 1 / dolar);
    }
};

//BOTON ELIMINAR TODA LA LISTA
let btnBorrarLista = document.getElementById("btn-borrar-lista");
let labelBorrar = document.getElementById("label-borrar");
btnBorrarLista.onclick = () => {
    limpiarAlerts();

    if (listaProductos.length == 0) {
        alertMensaje("La lista de productos ya esta vacia", "warning");
    } else if (!btnBorrarLista.classList.contains("boton-personal-rojo")) {
        btnBorrarLista.classList.remove("boton-personal"); //primer click
        btnBorrarLista.classList.add("boton-personal-rojo");
        labelBorrar.textContent = "¿Esta seguro?";
        alertTablaProductos.textContent = "Presione nuevamente el boton para confirmar el borrado total";
    } else {
        listaProductos = [];
        actualizarTablaYTotal(listaProductos);
        localStorage.removeItem("lista-productos");

        btnBorrarLista.classList.remove("boton-personal-rojo");
        btnBorrarLista.classList.add("boton-personal");
        btnBorrarLista.textContent = "Eliminar";

        labelBorrar.textContent = "Borrar lista";
        alertTablaProductos.textContent = "Se borraron todos los productos de la lista";
        alertMensaje("Se borraron todos los productos de la lista");
    }
};

//BOTON FINALIZAR COMPRA
let btnComprarLista = document.getElementById("btn-comprar-lista");
btnComprarLista.onclick = () => {
    limpiarAlerts();
    if (listaProductos.length == 0) {
        alertMensaje("La lista de productos esta vacia", "error");
    } else {
        const totalTexto = spanPrecioTotal.textContent;
        Swal.fire({
            title: "Finalizar compra",
            text: `Total a pagar: ${totalTexto}`,
            icon: "warning",
            showCancelButton: true,
            buttonsStyling: false,
            confirmButtonText: "Confirmar compra",
            cancelButtonText: "Cancelar",
            customClass: {
                popup: "swal-contenedor",
                htmlContainer: "swal-texto-contenedor",
                confirmButton: "btn boton-personal mx-2",
                cancelButton: "btn boton-personal-rojo mx-2",
            },
        }).then((result) => {
            if (result.isConfirmed) {
                listaProductos = [];
                actualizarTablaYTotal(listaProductos);
                localStorage.removeItem("lista-productos");
                alertMensaje("Compra finalizada con exito");
            }
        });
    }
};
