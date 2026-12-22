revisarRol("cliente");

let carrito = [];
let total = 0;
let costo = 0;
let seccionElegida = "";
let idDetalle = 0;

mostrarPlatos();

$(window).on("storage", mostrarPlatos);

function elegirSeccion(seccion, boton) {
    seccionElegida = seccion;
    $(".tab-seccion").removeClass("activa");
    $(boton).addClass("activa");
    mostrarPlatos();
}

function mostrarPlatos() {
    let platos = leer("platos");
    let buscado = $("#buscar").val().toLowerCase();
    let html = "";

    for (let i = 0; i < secciones.length; i++) {
        let tarjetas = "";

        for (let j = 0; j < platos.length; j++) {
            let esDeLaSeccion = platos[j].seccion === secciones[i];
            let seEligio = seccionElegida === "" || seccionElegida === secciones[i];
            let coincide = platos[j].nombre.toLowerCase().includes(buscado);

            if (esDeLaSeccion && seEligio && coincide) {
                tarjetas += crearTarjeta(platos[j], colores[i]);
            }
        }

        if (tarjetas !== "") {
            html += '<h3 class="titulo-seccion fondo-' + colores[i] + '">' + secciones[i] + '</h3>' +
                    '<div class="row g-4 mb-5">' + tarjetas + '</div>';
        }
    }

    if (html === "") {
        html = '<div class="alert alert-warning">No encontramos platos con ese nombre.</div>';
    }
    $("#listaPlatos").html(html);
}

function crearTarjeta(plato, color) {
    let ancho = "col-sm-6 col-lg-4";
    if (color === "dia") {
        ancho = "col-12";
    }

    let boton = '<button class="btn btn-c btn-grande fondo-' + color + '" onclick="agregar(' + plato.id + ')">Agregar</button>';
    if (plato.disponible === false) {
        boton = '<button class="btn btn-c btn-grande" disabled>Agotado</button>';
    }

    return '<div class="' + ancho + '">' +
               '<div class="tarjeta-c plato plato-' + color + '">' +
                   '<img src="img/' + plato.imagen + '" alt="' + plato.nombre + '" onerror="this.src=\'img/sin-foto.jpg\'">' +
                   '<div class="plato-datos">' +
                       '<h4>' + plato.nombre + '</h4>' +
                       '<p class="texto-suave">' + plato.descripcion + '</p>' +
                       '<button class="btn btn-link enlace" onclick="verDetalle(' + plato.id + ')">Ver detalle</button>' +
                       '<div class="plato-pie">' +
                           '<span class="precio">' + bs(plato.precio) + '</span>' + boton +
                       '</div>' +
                   '</div>' +
               '</div>' +
           '</div>';
}

function verDetalle(id) {
    let plato = buscarPlato(leer("platos"), id);
    idDetalle = id;
    $("#detalleNombre").text(plato.nombre);
    $("#detalleFoto").attr("src", "img/" + plato.imagen);
    $("#detalleDescripcion").text(plato.descripcion);
    $("#detalleIngredientes").text(plato.ingredientes);
    $("#detallePrecio").text(bs(plato.precio));
    $("#detalleAgregar").prop("disabled", plato.disponible === false);
    $("#modalDetalle").modal("show");
}

function agregar(id) {
    for (let i = 0; i < carrito.length; i++) {
        if (carrito[i].id === id) {
            cambiarCantidad(i, 1);
            return;
        }
    }

    let plato = buscarPlato(leer("platos"), id);
    carrito.push({ id: id, nombre: plato.nombre, precio: plato.precio, costo: plato.costo, cantidad: 1 });
    mostrarCarrito();
}

function cambiarCantidad(posicion, cambio) {
    carrito[posicion].cantidad += cambio;
    if (carrito[posicion].cantidad === 0) {
        carrito.splice(posicion, 1);
    }
    mostrarCarrito();
}

function vaciarCarrito() {
    carrito = [];
    mostrarCarrito();
}

function mostrarCarrito() {
    let html = "";
    let resumen = "";
    total = 0;
    costo = 0;

    for (let i = 0; i < carrito.length; i++) {
        let item = carrito[i];
        total += item.precio * item.cantidad;
        costo += item.costo * item.cantidad;

        resumen += '<li>' + item.cantidad + ' × ' + item.nombre + '</li>';
        html += '<li class="list-group-item px-0">' +
                    '<div class="d-flex justify-content-between">' +
                        '<span>' + item.nombre + '</span>' +
                        '<strong>' + bs(item.precio * item.cantidad) + '</strong>' +
                    '</div>' +
                    '<button class="btn btn-c btn-blanco" onclick="cambiarCantidad(' + i + ', -1)">−</button>' +
                    '<strong class="mx-3">' + item.cantidad + '</strong>' +
                    '<button class="btn btn-c btn-blanco" onclick="cambiarCantidad(' + i + ', 1)">+</button>' +
                '</li>';
    }

    $("#listaCarrito").html(html);
    $("#resumenPedido").html(resumen);
    $(".total").text(bs(total));
    $("#btnConfirmar").prop("disabled", carrito.length === 0);
}

function enviarPedido() {
    if (hayVacios(["#nombre"])) {
        return;
    }

    let pedidos = leer("pedidos");
    let pedido = {
        numero: pedidos.length + 1,
        cliente: $("#nombre").val(),
        tipo: $("input[name=tipo]:checked").val(),
        platos: carrito,
        total: total,
        costo: costo,
        estado: "Recibido",
        pagado: false,
        pago: "",
        fecha: fechaHoy(),
        hora: horaActual()
    };
    pedidos.push(pedido);
    guardar("pedidos", pedidos);

    $("#graciasNumero").text(pedido.numero);
    $("#formPedido").hide();
    $("#gracias").show();
}
