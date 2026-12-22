let letras = "abcdefghijklmnñopqrstuvwxyzáéíóúü ";
let numeros = "0123456789";

function limpiar(campo, permitidos, mensaje) {
    let texto = campo.value;
    let limpio = "";

    for (let i = 0; i < texto.length; i++) {
        if (permitidos.includes(texto[i].toLowerCase())) {
            limpio = limpio + texto[i];
        }
    }

    if (limpio !== texto) {
        campo.value = limpio;
        mostrarAviso(campo, mensaje);
    } else {
        quitarAviso(campo);
    }
}

function soloLetras(campo) {
    limpiar(campo, letras, "Aquí solo se pueden escribir letras.");
}

function soloNumeros(campo) {
    limpiar(campo, numeros, "Aquí solo se pueden escribir números.");
}

function soloPrecio(campo) {
    limpiar(campo, numeros + ".", "Solo números. Los centavos van con punto: 12.50");
}

function soloTexto(campo) {
    limpiar(campo, letras + numeros + ".,:()-", "Ese signo no se puede usar aquí.");
}

function sinEspacios(campo) {
    limpiar(campo, "abcdefghijklmnopqrstuvwxyz" + numeros + "-.", "Sin espacios, tildes ni signos.");
}

function mostrarAviso(campo, mensaje) {
    $(campo).addClass("campo-error");
    $(campo).next().text(mensaje);
}

function quitarAviso(campo) {
    $(campo).removeClass("campo-error");
    $(campo).next().text("");
}

function hayVacios(campos) {
    let vacios = false;
    for (let i = 0; i < campos.length; i++) {
        if ($(campos[i]).val().trim() === "") {
            mostrarAviso(campos[i], "Este campo es obligatorio.");
            vacios = true;
        }
    }
    return vacios;
}
