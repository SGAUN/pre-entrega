# Aserradero Muldraught

Pagina web para armar pedidos de un aserradero: podes elegir muebles listos para ensamblar, pedir cortes de madera a medida o agregar herramientas y manejar al pedido para comparlas, todo desde el carrito con guardado automático y conversión entre ARS y USD.

## Que hace?

- **Catalogo desde JSON:** trae los muebles edicion limitada y las herramientas desde archivos JSON locales y los muestra en pantalla automaticamente.
- **Cortes de madera a medida:** calcula al toque el area y el precio ($20 ARS/cm^2$) para cortes circulares, cuadrados, rectangulares o personalizados, dejando elegir entre pino, roble, cedro y MDF.
- **Carrito con guardado automatico:** si agregas dos productos iguales te suma la cantidad, y guarda todo para que no pierdas el pedido al recargar o cambiar de pestana.
- **Tabla, orden y filtros:** muestra cada item con su subtotal y el total general en ARS. Podes ordenar de menor a mayor o al reves por precio, y buscar por ID o precio exacto.
- **Edicion y cambio de moneda:** te deja borrar de a uno (o elegir cual borrar desde la lista), sacar el primero, el ultimo o por indice, cambiar cantidades, pasar precios entre ARS y USD, vaciar la lista (con doble confirmacion) o finalizar la compra.
- **Alertas y avisos:** usa **SweetAlert2** para las confirmaciones y **Toastify** para los avisos rapidos, sumado a los mensajes de estado de cada seccion.

## Estructura del proyecto

```text
/
├── index.html                  # Portada y presentacion de servicios del aserradero
├── README.md                   # Descripcion general, funciones y estructura del proyecto
├── pages/
│   ├── catalogo.html           # Muebles edicion limitada, calculadora de cortes y herramientas
│   └── carrito.html            # Tabla del pedido, edicion, filtros, conversion y compra
├── css/
│   └── style.css               # Estilos personalizados, diseno oscuro y clases de alertas
├── js/
│   ├── main.js                 # Clase Producto, constantes, localStorage y funciones de alertas
│   ├── catalogo.js             # Carga de JSON, calculo de cortes y agregado al carrito
│   └── carrito.js              # Renderizado de tabla, filtros, edicion, conversion y compra
├── data/
│   ├── lista-muebles-edicion-limitada.json   # Datos de los muebles edicion limitada
│   └── lista-herramientas.json               # Datos del catalogo de herramientas
└── assets/
    └── img/                    # Logos, renders de muebles, cortes, calculadora e iconos
```

