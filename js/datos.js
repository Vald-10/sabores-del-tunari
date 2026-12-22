let usuarios = [
    { usuario: "kiosco", clave: "kiosco123", rol: "cliente", pagina: "kiosco.html" },
    { usuario: "caja", clave: "caja123", rol: "caja", pagina: "caja.html" },
    { usuario: "admin", clave: "admin123", rol: "admin", pagina: "admin.html" }
];

let secciones = ["Platos del día", "A la carta", "Sopas", "Bebidas"];
let colores = ["dia", "carta", "sopas", "bebidas"];

let platosIniciales = [
    {
        id: 1, nombre: "Almuerzo del día", seccion: "Platos del día", precio: 25, costo: 14,
        imagen: "almuerzo-del-dia.jpg", disponible: true,
        sopa: "Sopa de quinua", segundo: "Pollo al horno con arroz", refresco: "Refresco de linaza",
        descripcion: "Sopa de quinua, pollo al horno con arroz y refresco de linaza.",
        ingredientes: "Sopa, segundo y refresco"
    },
    {
        id: 2, nombre: "Silpancho", seccion: "A la carta", precio: 45, costo: 24,
        imagen: "silpancho.jpg", disponible: true,
        descripcion: "Carne apanada bien delgada sobre arroz y papa, con huevo frito.",
        ingredientes: "Carne de res, arroz, papa, huevo, tomate, cebolla, locoto"
    },
    {
        id: 3, nombre: "Pique macho", seccion: "A la carta", precio: 60, costo: 33,
        imagen: "pique-macho.jpg", disponible: true,
        descripcion: "Trozos de carne y salchicha sobre papas fritas, con tomate y locoto.",
        ingredientes: "Carne de res, salchicha, papas fritas, cebolla, tomate, locoto"
    },
    {
        id: 4, nombre: "Chicharrón", seccion: "A la carta", precio: 55, costo: 30,
        imagen: "chicharron.jpg", disponible: true,
        descripcion: "Cerdo cocido en su propia grasa, servido con mote, papa y llajua.",
        ingredientes: "Carne de cerdo, mote, papa, llajua"
    },
    {
        id: 5, nombre: "Picante mixto", seccion: "A la carta", precio: 65, costo: 36,
        imagen: "picante-mixto.jpg", disponible: false,
        descripcion: "Pollo y lengua en salsa de ají colorado, con chuño y arroz.",
        ingredientes: "Pollo, lengua, ají colorado, chuño, arroz"
    },
    {
        id: 6, nombre: "Sopa de maní", seccion: "Sopas", precio: 20, costo: 9,
        imagen: "sopa-de-mani.jpg", disponible: true,
        descripcion: "Sopa espesa de maní con papas fritas encima.",
        ingredientes: "Maní, carne de res, fideo, papas fritas, perejil"
    },
    {
        id: 7, nombre: "Mocochinchi", seccion: "Bebidas", precio: 8, costo: 2,
        imagen: "mocochinchi.jpg", disponible: true,
        descripcion: "Refresco frío de durazno deshidratado con canela.",
        ingredientes: "Durazno deshidratado, canela, clavo de olor, azúcar"
    },
    {
        id: 8, nombre: "Chicha de maíz", seccion: "Bebidas", precio: 10, costo: 3,
        imagen: "chicha-de-maiz.jpg", disponible: true,
        descripcion: "Bebida tradicional de maíz fermentado, servida fría.",
        ingredientes: "Maíz y agua"
    }
];

function leer(tabla) {
    return JSON.parse(localStorage.getItem(tabla));
}

function guardar(tabla, lista) {
    localStorage.setItem(tabla, JSON.stringify(lista));
}

if (localStorage.getItem("platos") === null) {
    guardar("platos", platosIniciales);
    guardar("pedidos", []);
    guardar("reservas", []);
}

function buscarPlato(platos, id) {
    for (let i = 0; i < platos.length; i++) {
        if (platos[i].id === id) {
            return platos[i];
        }
    }
}

function bs(monto) {
    return "Bs " + monto.toFixed(2);
}

function dosCifras(numero) {
    if (numero < 10) {
        return "0" + numero;
    }
    return numero;
}

function fechaHoy() {
    let hoy = new Date();
    return hoy.getFullYear() + "-" + dosCifras(hoy.getMonth() + 1) + "-" + dosCifras(hoy.getDate());
}

function horaActual() {
    let hoy = new Date();
    return dosCifras(hoy.getHours()) + ":" + dosCifras(hoy.getMinutes());
}
