function entrar() {
    if (hayVacios(["#usuario", "#clave"])) {
        return;
    }

    let usuario = $("#usuario").val().toLowerCase();
    let clave = $("#clave").val();

    for (let i = 0; i < usuarios.length; i++) {
        if (usuarios[i].usuario === usuario && usuarios[i].clave === clave) {
            sessionStorage.setItem("rol", usuarios[i].rol);
            location.href = usuarios[i].pagina;
            return;
        }
    }

    mostrarAviso("#clave", "Usuario o contraseña incorrectos.");
}
