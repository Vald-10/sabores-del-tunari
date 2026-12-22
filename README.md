[kiosco.html](https://github.com/user-attachments/files/36733587/kiosco.html)
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sabores del Tunari | Haz tu pedido</title>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@800&family=Inter:wght@400;600;700&display=swap">
    <link rel="stylesheet" href="css/bootstrap.min.css">
    <link rel="stylesheet" href="css/estilos.css">
</head>
<body>

    <div class="franja"></div>
    <header class="barra">
        <span class="marca">Sabores del Tunari</span>
        <span class="fs-4 fw-bold">¿Qué vas a comer hoy?</span>
        <button class="btn btn-c btn-blanco btn-sm" onclick="salir()">Salir</button>
    </header>

    <main class="container-fluid p-4">
        <div class="row g-4">

            <section class="col-lg-8 col-xl-9">
                <div class="d-flex flex-wrap gap-2 mb-3">
                    <button class="btn btn-c btn-grande tab-seccion fondo-tinta activa" onclick="elegirSeccion('', this)">Todo</button>
                    <button class="btn btn-c btn-grande tab-seccion fondo-dia" onclick="elegirSeccion('Platos del día', this)">Platos del día</button>
                    <button class="btn btn-c btn-grande tab-seccion fondo-carta" onclick="elegirSeccion('A la carta', this)">A la carta</button>
                    <button class="btn btn-c btn-grande tab-seccion fondo-sopas" onclick="elegirSeccion('Sopas', this)">Sopas</button>
                    <button class="btn btn-c btn-grande tab-seccion fondo-bebidas" onclick="elegirSeccion('Bebidas', this)">Bebidas</button>
                </div>

                <div class="buscador mb-4">
                    <label for="buscar" class="form-label">Buscar un plato</label>
                    <input type="text" id="buscar" class="form-control form-control-lg" maxlength="30" oninput="soloLetras(this); mostrarPlatos()">
                    <small class="aviso"></small>
                </div>

                <div id="listaPlatos"></div>
            </section>

            <aside class="col-lg-4 col-xl-3">
                <div class="tarjeta-c p-3 carrito">
                    <h2 class="h3">Tu pedido</h2>
                    <ul class="list-group list-group-flush" id="listaCarrito"></ul>
                    <p class="d-flex justify-content-between mt-3">Total <span class="total">Bs 0.00</span></p>
                    <button id="btnConfirmar" class="btn btn-c btn-grande fondo-sopas w-100 mx-0" data-bs-toggle="modal" data-bs-target="#modalPedido" disabled>Confirmar pedido</button>
                    <button class="btn btn-link enlace w-100 mt-2" onclick="vaciarCarrito()">Empezar de nuevo</button>
                </div>
            </aside>
        </div>
    </main>

    <div class="modal fade" id="modalDetalle" tabindex="-1">
        <div class="modal-dialog modal-dialog-centered modal-lg">
            <div class="modal-content p-4">
                <h3 id="detalleNombre"></h3>
                <img id="detalleFoto" class="foto-detalle" src="img/sin-foto.jpg" alt="" onerror="this.src='img/sin-foto.jpg'">
                <p class="fs-5 mt-3" id="detalleDescripcion"></p>
                <p><strong>Ingredientes:</strong> <span id="detalleIngredientes"></span></p>
                <p class="precio" id="detallePrecio"></p>
                <div class="d-flex justify-content-end gap-2">
                    <button class="btn btn-c btn-blanco btn-grande" data-bs-dismiss="modal">Volver</button>
                    <button class="btn btn-c btn-grande fondo-dia" id="detalleAgregar" data-bs-dismiss="modal" onclick="agregar(idDetalle)">Agregar al pedido</button>
                </div>
            </div>
        </div>
    </div>

    <div class="modal fade" id="modalPedido" tabindex="-1" data-bs-backdrop="static" data-bs-keyboard="false">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content p-4">

                <form id="formPedido" onsubmit="enviarPedido(); return false">
                    <h3>Confirma tu pedido</h3>
                    <ul class="fs-5" id="resumenPedido"></ul>
                    <p class="fs-5">Total: <span class="total">Bs 0.00</span></p>

                    <label for="nombre" class="form-label">Tu nombre</label>
                    <input type="text" id="nombre" class="form-control" maxlength="30" oninput="soloLetras(this)" autocomplete="off">
                    <small class="aviso"></small>

                    <div class="d-flex gap-3 my-4">
                        <input type="radio" class="btn-check" name="tipo" id="tipoAqui" value="Comer aquí" checked>
                        <label class="btn btn-c btn-blanco btn-grande flex-fill" for="tipoAqui">Comer aquí</label>
                        <input type="radio" class="btn-check" name="tipo" id="tipoLlevar" value="Para llevar">
                        <label class="btn btn-c btn-blanco btn-grande flex-fill" for="tipoLlevar">Para llevar</label>
                    </div>

                    <button type="button" class="btn btn-c btn-blanco btn-grande" data-bs-dismiss="modal">Seguir eligiendo</button>
                    <button class="btn btn-c btn-grande fondo-sopas">Enviar pedido</button>
                </form>

                <div id="gracias" class="text-center" style="display: none">
                    <h3>¡Gracias!</h3>
                    <p class="fs-5">Tu número de pedido es</p>
                    <p class="numero-pedido" id="graciasNumero"></p>
                    <p class="fs-5">Acércate a caja para pagar <span class="total"></span></p>
                    <button class="btn btn-c btn-grande fondo-dia" onclick="location.reload()">Hacer otro pedido</button>
                </div>
            </div>
        </div>
    </div>

    <script src="js/jquery-3.7.1.min.js"></script>
    <script src="js/bootstrap.bundle.min.js"></script>
    <script src="js/datos.js"></script>
    <script src="js/sesion.js"></script>
    <script src="js/validaciones.js"></script>
    <script src="js/kiosco.js"></script>
</body>
</html>
