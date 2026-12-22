revisarRol("caja");

let estados = ["Recibido", "En preparación", "Listo", "Entregado", "Cancelado"];
let numeroCobro = 0;
let totalCobro = 0;

for (let i = 1; i <= 18; i++) {
    $("#mesa").append('<option value="' + i + '">Mesa ' + i + '</option>');
}

mostrarPedidos();
mostrarReservas();

$(window).on("storage", mostrarPedidos);

function mostrarPedidos() {
    let pedidos = leer("pedidos");
    let verTodos = $("#verTodos").is(":checked");
    let pendientes = 0;
    let html = "";

    for (let i = pedidos.length - 1; i >= 0; i--) {
        let pedido = pedidos[i];
        let terminado = pedido.estado === "Cancelado" || (pedido.estado === "Entregado" && pedido.pagado);

        if (pedido.fecha === fechaHoy()) {
            if (!terminado) {
                pendientes++;
            }
            if (!terminado || verTodos) {
                html += crearPedido(pedido);
            }
        }
    }

    if (html === "") {
        html = '<p class="texto-suave">No hay pedidos para mostrar.</p>';
    }
    $("#listaPedidos").html(html);
    $("#pendientes").text(pendientes);
}

function crearPedido(pedido) {
    let posicion = estados.indexOf(pedido.estado);
    let platos = "";
    let pago = "";
    let botones = "";

    for (let i = 0; i < pedido.platos.length; i++) {
        platos += '<li>' + pedido.platos[i].cantidad + ' × ' + pedido.platos[i].nombre + '</li>';
    }

    if (posicion < 3) {
        botones += '<button class="btn btn-c fondo-tinta" onclick="avanzar(' + pedido.numero + ')">Pasar a ' + estados[posicion + 1] + '</button> ';
    }

    if (pedido.pagado) {
        pago = '<span class="estado estado-pagado">Pagado: ' + pedido.pago + '</span>';
    } else if (pedido.estado !== "Cancelado") {
        pago = '<span class="estado estado-por-cobrar">Por cobrar</span>';
        botones += '<button class="btn btn-c fondo-sopas" onclick="abrirCobro(' + pedido.numero + ')">Cobrar</button> ' +
                   '<button class="btn btn-c btn-blanco" onclick="cancelar(' + pedido.numero + ')">Cancelar</button>';
    }

    return '<div class="col-md-6 col-xl-4">' +
               '<div class="tarjeta-c p-3 h-100" id="pedido-' + pedido.numero + '">' +
                   '<h3>N° ' + pedido.numero + ' · ' + pedido.cliente + '</h3>' +
                   '<p class="texto-suave">' + pedido.hora + ' · ' + pedido.tipo + '</p>' +
                   '<span class="estado estado-' + posicion + '">' + pedido.estado + '</span> ' + pago +
                   '<ul class="mt-3">' + platos + '</ul>' +
                   '<p class="fs-4 fw-bold">Total: ' + bs(pedido.total) + '</p>' + botones +
               '</div>' +
           '</div>';
}

function avanzar(numero) {
    let pedidos = leer("pedidos");
    let posicion = estados.indexOf(pedidos[numero - 1].estado);
    pedidos[numero - 1].estado = estados[posicion + 1];
    guardar("pedidos", pedidos);
    mostrarPedidos();
}

function cancelar(numero) {
    if (confirm("¿Cancelar el pedido N° " + numero + "?")) {
        let pedidos = leer("pedidos");
        pedidos[numero - 1].estado = "Cancelado";
        guardar("pedidos", pedidos);
        mostrarPedidos();
    }
}

function abrirCobro(numero) {
    numeroCobro = numero;
    totalCobro = leer("pedidos")[numero - 1].total;
    $("#cobroNumero").text(numero);
    $("#cobroTotal").text(bs(totalCobro));
    $("#cambio").text(bs(0));
    $("#monto").val("");
    quitarAviso("#monto");

    $("#pagoEfectivo").prop("checked", true);
    $("#grupoEfectivo").show();
    $("#modalCobro").modal("show");
}

function calcularCambio() {
    let monto = Number($("#monto").val());
    if (monto >= totalCobro) {
        $("#cambio").text(bs(monto - totalCobro));
    } else {
        $("#cambio").text(bs(0));
    }
}

function registrarPago() {
    let pago = $("input[name=pago]:checked").val();
    let monto = Number($("#monto").val());

    if (pago === "Efectivo" && (isNaN(monto) || monto < totalCobro)) {
        mostrarAviso("#monto", "El monto no alcanza o está mal escrito.");
        return;
    }

    let pedidos = leer("pedidos");
    pedidos[numeroCobro - 1].pagado = true;
    pedidos[numeroCobro - 1].pago = pago;
    guardar("pedidos", pedidos);
    mostrarPedidos();
    $("#modalCobro").modal("hide");
}

function registrarReserva() {
    $("#mensajeReserva").hide();
    if (hayVacios(["#cliente", "#celular", "#fecha", "#hora", "#mesa", "#personas"])) {
        return;
    }

    let reservas = leer("reservas");
    let celular = $("#celular").val();
    let fecha = $("#fecha").val();
    let hora = $("#hora").val();
    let mesa = $("#mesa").val();
    let personas = Number($("#personas").val());
    let dia = new Date(fecha + "T12:00").getDay();

    if (celular.length !== 8 || (celular[0] !== "6" && celular[0] !== "7")) {
        mostrarAviso("#celular", "Son 8 números y empieza con 6 o 7.");
        return;
    }
    if (fecha < fechaHoy()) {
        mostrarAviso("#fecha", "Esa fecha ya pasó.");
        return;
    }
    if (dia === 1) {
        mostrarAviso("#fecha", "Los lunes está cerrado.");
        return;
    }
    if (hora < "11:30" || hora > "22:00") {
        mostrarAviso("#hora", "Se atiende de 11:30 a 22:00.");
        return;
    }
    if (personas < 1 || personas > 12) {
        mostrarAviso("#personas", "De 1 a 12 personas.");
        return;
    }

    for (let i = 0; i < reservas.length; i++) {
        let r = reservas[i];
        if (r.mesa === mesa && r.fecha === fecha && r.hora === hora && r.estado !== "Cancelada") {
            mostrarAviso("#mesa", "Esa mesa ya está reservada a esa hora.");
            return;
        }
    }

    reservas.push({
        cliente: $("#cliente").val(), celular: celular, fecha: fecha,
        hora: hora, mesa: mesa, personas: personas, estado: "Pendiente"
    });
    guardar("reservas", reservas);
    mostrarReservas();
    $("#formReserva")[0].reset();
    $("#mensajeReserva").show();
}

function mostrarReservas() {
    let reservas = leer("reservas");
    let html = "";

    for (let i = 0; i < reservas.length; i++) {
        let r = reservas[i];
        let botones = "";

        if (r.estado === "Pendiente") {
            botones += '<button class="btn btn-c btn-sm fondo-sopas" onclick="cambiarReserva(' + i + ', \'Confirmada\')">Confirmar</button> ';
        }
        if (r.estado !== "Cancelada") {
            botones += '<button class="btn btn-c btn-sm btn-blanco" onclick="cambiarReserva(' + i + ', \'Cancelada\')">Cancelar</button>';
        }

        if (r.fecha >= fechaHoy()) {
            html += '<tr>' +
                        '<td>' + r.fecha + '</td>' +
                        '<td>' + r.hora + '</td>' +
                        '<td>' + r.mesa + '</td>' +
                        '<td>' + r.cliente + '</td>' +
                        '<td>' + r.celular + '</td>' +
                        '<td>' + r.personas + '</td>' +
                        '<td><span class="estado">' + r.estado + '</span></td>' +
                        '<td>' + botones + '</td>' +
                    '</tr>';
        }
    }

    if (html === "") {
        html = '<tr><td colspan="8">No hay reservas.</td></tr>';
    }
    $("#tablaReservas").html(html);
}

function cambiarReserva(posicion, estado) {
    let reservas = leer("reservas");
    reservas[posicion].estado = estado;
    guardar("reservas", reservas);
    mostrarReservas();
}
