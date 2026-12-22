revisarRol("admin");

let idEditar = 0;

$("#fechaReporte").val(fechaHoy());
for (let i = 0; i < secciones.length; i++) {
    $("#seccion").append('<option>' + secciones[i] + '</option>');
}

mostrarReporte();
mostrarPlatos();
cargarMenu();

$(window).on("storage", mostrarReporte);

function mostrarReporte() {
    let pedidos = leer("pedidos");
    let fecha = $("#fechaReporte").val();
    let cantidad = 0, cancelados = 0, aqui = 0, llevar = 0;
    let ventas = 0, costos = 0, porCobrar = 0;
    let vendidos = [];

    for (let i = 0; i < pedidos.length; i++) {
        let pedido = pedidos[i];

        if (pedido.fecha === fecha && pedido.estado === "Cancelado") {
            cancelados++;
        } else if (pedido.fecha === fecha) {
            cantidad++;

            if (pedido.tipo === "Comer aquí") {
                aqui++;
            } else {
                llevar++;
            }

            if (pedido.pagado) {
                ventas += pedido.total;
                costos += pedido.costo;
                for (let j = 0; j < pedido.platos.length; j++) {
                    sumarVendido(vendidos, pedido.platos[j]);
                }
            } else {
                porCobrar += pedido.total;
            }
        }
    }

    $("#repPedidos").text(cantidad);
    $("#repVentas").text(bs(ventas));
    $("#repCostos").text(bs(costos));
    $("#repGanancia").text(bs(ventas - costos));
    $("#repPorCobrar").text(bs(porCobrar));
    $("#repAqui").text(aqui);
    $("#repLlevar").text(llevar);
    $("#repCancelados").text(cancelados);
    mostrarVendidos(vendidos);
}

function sumarVendido(vendidos, plato) {
    let venta = plato.precio * plato.cantidad;
    let ganancia = (plato.precio - plato.costo) * plato.cantidad;

    for (let i = 0; i < vendidos.length; i++) {
        if (vendidos[i].nombre === plato.nombre) {
            vendidos[i].cantidad += plato.cantidad;
            vendidos[i].venta += venta;
            vendidos[i].ganancia += ganancia;
            return;
        }
    }
    vendidos.push({ nombre: plato.nombre, cantidad: plato.cantidad, venta: venta, ganancia: ganancia });
}

function mostrarVendidos(vendidos) {
    let html = "";
    let mayor = 0;
    let nombre = "todavía no hay ventas";

    for (let i = 0; i < vendidos.length; i++) {
        let v = vendidos[i];
        html += '<tr>' +
                    '<td>' + v.nombre + '</td>' +
                    '<td>' + v.cantidad + '</td>' +
                    '<td>' + bs(v.venta) + '</td>' +
                    '<td>' + bs(v.ganancia) + '</td>' +
                '</tr>';

        if (v.cantidad > mayor) {
            mayor = v.cantidad;
            nombre = v.nombre + " (" + v.cantidad + ")";
        }
    }

    $("#tablaVendidos").html(html);
    $("#masVendido").text(nombre);
}

function mostrarPlatos() {
    let platos = leer("platos");
    let html = "";

    for (let i = 0; i < platos.length; i++) {
        let p = platos[i];
        let marcado = "";
        if (p.disponible) {
            marcado = "checked";
        }

        html += '<tr>' +
                    '<td><img class="mini-foto" src="img/' + p.imagen + '" alt="" onerror="this.src=\'img/sin-foto.jpg\'"></td>' +
                    '<td><strong>' + p.nombre + '</strong><br><small>' + p.seccion + '</small></td>' +
                    '<td>' + bs(p.precio) + '</td>' +
                    '<td>' + bs(p.costo) + '</td>' +
                    '<td><input type="checkbox" class="form-check-input" ' + marcado + ' onchange="cambiarDisponible(' + p.id + ', this.checked)"></td>' +
                    '<td><button class="btn btn-c btn-sm btn-blanco" onclick="editarPlato(' + p.id + ')">Editar</button> ' +
                        '<button class="btn btn-c btn-sm fondo-dia" onclick="borrarPlato(' + p.id + ')">Borrar</button></td>' +
                '</tr>';
    }
    $("#tablaPlatos").html(html);
}

function precioMalo(cajaPrecio, cajaCosto) {
    let precio = Number($(cajaPrecio).val());
    let costo = Number($(cajaCosto).val());

    if (isNaN(precio) || precio <= 0) {
        mostrarAviso(cajaPrecio, "Escribe un precio mayor a 0.");
        return true;
    }
    if (isNaN(costo) || costo <= 0 || costo >= precio) {
        mostrarAviso(cajaCosto, "El costo debe ser mayor a 0 y menor que el precio.");
        return true;
    }
    return false;
}

function guardarPlato() {
    if (hayVacios(["#nombre", "#seccion", "#precio", "#costo", "#descripcion", "#ingredientes", "#imagen"])) {
        return;
    }
    if (precioMalo("#precio", "#costo")) {
        return;
    }

    let platos = leer("platos");
    let plato;

    if (idEditar === 0) {
        let ultimo = platos[platos.length - 1];
        plato = { id: ultimo.id + 1, disponible: true };
        platos.push(plato);
    } else {
        plato = buscarPlato(platos, idEditar);
    }

    plato.nombre = $("#nombre").val();
    plato.seccion = $("#seccion").val();
    plato.precio = Number($("#precio").val());
    plato.costo = Number($("#costo").val());
    plato.descripcion = $("#descripcion").val();
    plato.ingredientes = $("#ingredientes").val();
    plato.imagen = $("#imagen").val();

    guardar("platos", platos);
    mostrarPlatos();
    cargarMenu();
    nuevoPlato();
    $("#mensajePlato").show();
}

function editarPlato(id) {
    let plato = buscarPlato(leer("platos"), id);
    nuevoPlato();
    idEditar = id;
    $("#tituloPlato").text("Editar plato");
    $("#nombre").val(plato.nombre);
    $("#seccion").val(plato.seccion);
    $("#precio").val(plato.precio);
    $("#costo").val(plato.costo);
    $("#descripcion").val(plato.descripcion);
    $("#ingredientes").val(plato.ingredientes);
    $("#imagen").val(plato.imagen);
}

function nuevoPlato() {
    idEditar = 0;
    $("#tituloPlato").text("Nuevo plato");
    $("#formPlato")[0].reset();
    $("#formPlato .aviso").text("");
    $("#formPlato .campo-error").removeClass("campo-error");
    $("#mensajePlato").hide();
}

function borrarPlato(id) {
    if (id === 1) {
        alert("El almuerzo no se borra. Se cambia en la pestaña Menú del día.");
        return;
    }
    if (confirm("¿Borrar este plato de la carta?")) {
        let platos = leer("platos");
        for (let i = 0; i < platos.length; i++) {
            if (platos[i].id === id) {
                platos.splice(i, 1);
            }
        }
        guardar("platos", platos);
        mostrarPlatos();
        nuevoPlato();
    }
}

function cambiarDisponible(id, valor) {
    let platos = leer("platos");
    buscarPlato(platos, id).disponible = valor;
    guardar("platos", platos);
}

function cargarMenu() {
    let almuerzo = buscarPlato(leer("platos"), 1);
    $("#sopa").val(almuerzo.sopa);
    $("#segundo").val(almuerzo.segundo);
    $("#refresco").val(almuerzo.refresco);
    $("#menuPrecio").val(almuerzo.precio);
    $("#menuCosto").val(almuerzo.costo);
}

function guardarMenu() {
    $("#mensajeMenu").hide();
    if (hayVacios(["#sopa", "#segundo", "#refresco", "#menuPrecio", "#menuCosto"])) {
        return;
    }
    if (precioMalo("#menuPrecio", "#menuCosto")) {
        return;
    }

    let platos = leer("platos");
    let almuerzo = buscarPlato(platos, 1);
    almuerzo.sopa = $("#sopa").val();
    almuerzo.segundo = $("#segundo").val();
    almuerzo.refresco = $("#refresco").val();
    almuerzo.precio = Number($("#menuPrecio").val());
    almuerzo.costo = Number($("#menuCosto").val());
    almuerzo.descripcion = almuerzo.sopa + ", " + almuerzo.segundo + " y " + almuerzo.refresco + ".";

    guardar("platos", platos);
    mostrarPlatos();
    $("#mensajeMenu").show();
}

function restablecer() {
    if (confirm("Se borrarán los pedidos, las reservas y los cambios de la carta. ¿Seguir?")) {
        guardar("platos", platosIniciales);
        guardar("pedidos", []);
        guardar("reservas", []);
        location.reload();
    }
}
