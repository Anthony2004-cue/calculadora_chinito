// PRODUCTOS DEL CHINITO 2

const productos = [
    { id: 1, nombre: "Sancocho de Bagre", precio: 375, categoria: "platos" },
    { id: 2, nombre: "Salvaje", precio: 375, categoria: "platos" },
    { id: 3, nombre: "Guatita", precio: 350, categoria: "platos" },
    { id: 4, nombre: "½ Guatita", precio: 225, categoria: "platos" },
    { id: 5, nombre: "Mixta", precio: 375, categoria: "platos" },
    { id: 6, nombre: "½ Mixta", precio: 350, categoria: "platos" },
    { id: 7, nombre: "Americana", precio: 375, categoria: "platos" },
    { id: 8, nombre: "½ Americana", precio: 350, categoria: "platos" },
    { id: 9, nombre: "Pollo con Guata", precio: 375, categoria: "platos" },
    { id: 10, nombre: "Encebollado", precio: 375, categoria: "platos" },
    { id: 11, nombre: "½ Encebollado", precio: 325, categoria: "platos" },
    { id: 12, nombre: "Bandera", precio: 500, categoria: "platos" },
    { id: 13, nombre: "½ Bandera", precio: 425, categoria: "platos" },
    { id: 14, nombre: "Ceviche de Camarón", precio: 725, categoria: "platos" },
    { id: 15, nombre: "½ Ceviche de Camarón", precio: 525, categoria: "platos" },

    // BEBIDAS

    { id: 16, nombre: "Horchata / Fresco", precio: 50, categoria: "bebidas" },
    { id: 17, nombre: "Jarra Horchata / Fresco", precio: 300, categoria: "bebidas" },
    { id: 18, nombre: "Cola de Litro", precio: 200, categoria: "bebidas" },
    { id: 19, nombre: "Cola 500ml", precio: 100, categoria: "bebidas" },
    { id: 20, nombre: "Cola Personal", precio: 75, categoria: "bebidas" },
    { id: 21, nombre: "Café", precio: 50, categoria: "bebidas" },

    // PORCIONES

    { id: 22, nombre: "Porción de arroz", precio: 125, categoria: "porciones" },
    { id: 23, nombre: "Porción de chifle", precio: 50, categoria: "porciones" }
];

let pedido = {};
let categoriaActual = "todos";
let totalActual = 0;

// ELEMENTOS DEL HTML

const contenedor = document.getElementById("productos");
const contenedorPorciones = document.getElementById("porciones");
const listaPedido = document.getElementById("lista-pedido");
const buscador = document.getElementById("buscador");
const envases = document.getElementById("envases");
const envasesPequenos = document.getElementById("envases-pequenos");
const efectivo = document.getElementById("efectivo");

// FORMATO MONETARIO

function dinero(centavos) {
    return "$" + (centavos / 100).toFixed(2);
}

// NORMALIZAR TEXTO PARA EL BUSCADOR

function normalizar(texto) {
    return texto.toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}

// CREAR TARJETA DE PRODUCTO

function crearTarjeta(producto) {

    const cantidad = pedido[producto.id] || 0;

    const tarjeta = document.createElement("article");

    tarjeta.className =
        "tarjeta" + (cantidad > 0 ? " seleccionado" : "");

    tarjeta.id = "producto-" + producto.id;

    tarjeta.innerHTML = `
        <h3>${producto.nombre}</h3>

        <span class="precio">
            ${dinero(producto.precio)}
        </span>

        <div class="controles">

            <button class="restar"
                    aria-label="Restar ${producto.nombre}"
                    onclick="cambiarCantidad(${producto.id}, -1)"
                    ${cantidad === 0 ? "disabled" : ""}>
                −
            </button>

            <span class="cantidad">
                ${cantidad}
            </span>

            <button class="sumar"
                    aria-label="Sumar ${producto.nombre}"
                    onclick="cambiarCantidad(${producto.id}, 1)">
                +
            </button>

        </div>

        <p class="subtotal">
            Subtotal: ${dinero(producto.precio * cantidad)}
        </p>
    `;

    return tarjeta;

}

// MOSTRAR PRODUCTOS Y PORCIONES

function mostrarProductos() {

    const texto = normalizar(buscador.value);

    const filtrados = productos.filter(producto => {

        if (producto.categoria === "porciones") return false;

        const coincideCategoria =
            categoriaActual === "todos" ||
            producto.categoria === categoriaActual;

        const coincideNombre =
            normalizar(producto.nombre).includes(texto);

        return coincideCategoria && coincideNombre;

    });

    contenedor.innerHTML = "";

    filtrados.forEach(producto => {
        contenedor.appendChild(crearTarjeta(producto));
    });

    if (filtrados.length === 0) {
        contenedor.innerHTML =
            '<p class="vacio">No se encontraron productos.</p>';
    }

    // Mostrar las porciones en su apartado fijo
    if (contenedorPorciones) {

        contenedorPorciones.innerHTML = "";

        const porciones = productos.filter(p => p.categoria === "porciones");

        porciones.forEach(porcion => {
            contenedorPorciones.appendChild(crearTarjeta(porcion));
        });

    }

}

// SUMAR O RESTAR PRODUCTOS

function cambiarCantidad(id, cambio) {

    pedido[id] = Math.max(
        0,
        (pedido[id] || 0) + cambio
    );

    if (pedido[id] === 0) {
        delete pedido[id];
    }

    const producto = productos.find(p => p.id === id);
    const tarjeta = document.getElementById("producto-" + id);

    const cantidad = pedido[id] || 0;

    if (tarjeta) {

        tarjeta.querySelector(".cantidad").textContent =
            cantidad;

        tarjeta.querySelector(".subtotal").textContent =
            "Subtotal: " + dinero(producto.precio * cantidad);

        tarjeta.querySelector(".restar").disabled =
            cantidad === 0;

        tarjeta.classList.toggle(
            "seleccionado",
            cantidad > 0
        );

    }

    actualizarPedido();

}

// OBTENER CANTIDAD DE ENVASES

function obtenerCantidadInput(input) {

    return Math.max(
        0,
        Math.floor(Number(input.value) || 0)
    );

}

// ACTUALIZAR EL PEDIDO

function actualizarPedido() {

    let total = 0;
    let cantidadTotal = 0;

    listaPedido.innerHTML = "";

    productos.forEach(producto => {

        const cantidad = pedido[producto.id] || 0;

        if (cantidad > 0) {

            const subtotal = producto.precio * cantidad;

            total += subtotal;
            cantidadTotal += cantidad;

            listaPedido.innerHTML += `
                <div class="fila-pedido">

                    <span>
                        ${cantidad} × ${producto.nombre}
                    </span>

                    <strong>
                        ${dinero(subtotal)}
                    </strong>

                </div>
            `;

        }

    });

    const numeroEnvases = obtenerCantidadInput(envases);
    const costoEnvases = numeroEnvases * 25;

    const numeroEnvasesPequenos = obtenerCantidadInput(envasesPequenos);
    const costoEnvasesPequenos = numeroEnvasesPequenos * 10;

    total += costoEnvases + costoEnvasesPequenos;

    if (numeroEnvases > 0) {

        listaPedido.innerHTML += `
            <div class="fila-pedido">

                <span>
                    ${numeroEnvases} × Envase para llevar ($0.25)
                </span>

                <strong>
                    ${dinero(costoEnvases)}
                </strong>

            </div>
        `;

    }

    if (numeroEnvasesPequenos > 0) {

        listaPedido.innerHTML += `
            <div class="fila-pedido">

                <span>
                    ${numeroEnvasesPequenos} × Envase para llevar ($0.10)
                </span>

                <strong>
                    ${dinero(costoEnvasesPequenos)}
                </strong>

            </div>
        `;

    }

    if (cantidadTotal === 0 && numeroEnvases === 0 && numeroEnvasesPequenos === 0) {

        listaPedido.innerHTML = `
            <p class="vacio">
                Todavía no hay productos seleccionados.
            </p>
        `;

    }

    totalActual = total;

    document.getElementById("total").textContent =
        dinero(totalActual);

    document.getElementById("contador").textContent =
        cantidadTotal + " productos seleccionados";

    calcularCambio();

}

// CALCULAR EL CAMBIO DEL CLIENTE

function calcularCambio() {

    const cajaCambio = document.querySelector(".cambio");

    if (efectivo.value === "") {

        document.getElementById("texto-cambio").textContent =
            "Cambio";

        document.getElementById("cambio").textContent =
            "$0.00";

        cajaCambio.classList.remove("faltante");

        return;

    }

    const recibido = Math.round(
        Math.max(0, Number(efectivo.value) || 0) * 100
    );

    const diferencia = recibido - totalActual;

    document.getElementById("texto-cambio").textContent =
        diferencia >= 0 ? "Cambio" : "Dinero faltante";

    document.getElementById("cambio").textContent =
        dinero(Math.abs(diferencia));

    cajaCambio.classList.toggle(
        "faltante",
        diferencia < 0
    );

}

// FILTRAR POR CATEGORÍAS

document.querySelectorAll(".categorias button")
    .forEach(boton => {

        boton.addEventListener("click", () => {

            document.querySelectorAll(".categorias button")
                .forEach(b => b.classList.remove("activo"));

            boton.classList.add("activo");

            categoriaActual = boton.dataset.categoria;

            mostrarProductos();

        });

    });

// EVENTOS DEL BUSCADOR Y CAMPOS

buscador.addEventListener("input", mostrarProductos);

envases.addEventListener("input", actualizarPedido);
envases.addEventListener("change", () => {
    envases.value = obtenerCantidadInput(envases);
    actualizarPedido();
});

envasesPequenos.addEventListener("input", actualizarPedido);
envasesPequenos.addEventListener("change", () => {
    envasesPequenos.value = obtenerCantidadInput(envasesPequenos);
    actualizarPedido();
});

efectivo.addEventListener("input", calcularCambio);

// NUEVO PEDIDO

document.getElementById("limpiar")
    .addEventListener("click", () => {

        if (totalActual > 0) {

            const confirmar = confirm(
                "¿Deseas limpiar el pedido actual?"
            );

            if (!confirmar) return;

        }

        pedido = {};

        envases.value = 0;
        envasesPequenos.value = 0;
        efectivo.value = "";

        mostrarProductos();
        actualizarPedido();

    });

// IMPRIMIR PEDIDO

document.getElementById("imprimir")
    .addEventListener("click", () => {

        if (totalActual === 0) {

            alert("Primero selecciona los productos.");

            return;

        }

        window.print();

    });

// ENVIAR PEDIDO POR WHATSAPP

document.getElementById("enviar")
    .addEventListener("click", () => {

        if (totalActual === 0) {

            alert("Primero selecciona los productos.");

            return;

        }

        let mensaje = "*EL CHINITO 2*\n";
        mensaje += "*Nuevo pedido*\n\n";

        productos.forEach(producto => {

            const cantidad = pedido[producto.id] || 0;

            if (cantidad > 0) {

                mensaje +=
                    `${cantidad} x ${producto.nombre}`;

                mensaje +=
                    ` - ${dinero(cantidad * producto.precio)}\n`;

            }

        });

        const cantEnv25 = obtenerCantidadInput(envases);
        const cantEnv10 = obtenerCantidadInput(envasesPequenos);

        if (cantEnv25 > 0) {
            mensaje += `\nEnvases ($0.25): ${cantEnv25} - ${dinero(cantEnv25 * 25)}\n`;
        }

        if (cantEnv10 > 0) {
            mensaje += `${cantEnv25 > 0 ? "" : "\n"}Envases ($0.10): ${cantEnv10} - ${dinero(cantEnv10 * 10)}\n`;
        }

        mensaje +=
            `\n*TOTAL: ${dinero(totalActual)}*`;

        const telefono = "593990380360";

        const enlace =
            `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;

        window.open(
            enlace,
            "_blank",
            "noopener,noreferrer"
        );

    });

// INICIAR LA APLICACIÓN

mostrarProductos();
actualizarPedido();
