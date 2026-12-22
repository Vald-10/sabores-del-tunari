function revisarRol(rol) {
    if (sessionStorage.getItem("rol") !== rol) {
        location.href = "login.html";
    }
}

function salir() {
    sessionStorage.removeItem("rol");
    location.href = "login.html";
}

function verPanel(panel, boton) {
    $(".panel").hide();
    $(panel).show();
    $(".pestana").removeClass("activa");
    $(boton).addClass("activa");
}
