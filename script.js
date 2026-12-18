
const sobreContenedor = document.getElementById("abrirSobre");
const carta = document.getElementById("carta");
const textoSobre = document.getElementById("textoSobre");
const botonComenzar = document.getElementById("comenzarCartas");

let sobreAbierto = false;
let cartaAbierta = false;

sobreContenedor.addEventListener("click", function () {

    if (sobreAbierto) return;

    sobreAbierto = true;

    sobreContenedor.classList.add("abierto");

    textoSobre.textContent = "Toca la carta, mi niña 🤍";

});

carta.addEventListener("click", function (evento) {

    evento.stopPropagation();

    if (!sobreAbierto || cartaAbierta) return;

    cartaAbierta = true;

    carta.classList.add("desplegada");

    textoSobre.textContent = "Una carta escrita para ti 🤍";

});

botonComenzar.addEventListener("click", function (evento) {

    evento.stopPropagation();

    textoSobre.textContent =
        "Nuestro pequeño universo apenas comienza 🤍";

});
