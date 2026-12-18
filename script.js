
const sobreContenedor = document.getElementById("abrirSobre");
const carta = document.getElementById("carta");
const textoSobre = document.getElementById("textoSobre");

let sobreAbierto = false;
let cartaAbierta = false;

// PRIMER TOQUE: ABRIR SOBRE

sobreContenedor.addEventListener("click", function () {

    if (sobreAbierto) return;

    sobreAbierto = true;

    sobreContenedor.classList.add("abierto");

    textoSobre.textContent = "Toca la carta, mi niña 🤍";

});

// SEGUNDO TOQUE: DESPLEGAR CARTA

carta.addEventListener("click", function (evento) {

    evento.stopPropagation();

    if (!sobreAbierto || cartaAbierta) return;

    cartaAbierta = true;

    carta.classList.add("desplegada");

    textoSobre.textContent = "Una carta escrita para ti 🤍";

});
