
const sobreContenedor = document.getElementById("abrirSobre");
const carta = document.getElementById("carta");
const textoSobre = document.getElementById("textoSobre");

const botonPrimeraCarta = document.getElementById("irPrimeraCarta");
const portada = document.getElementById("portada");
const universoCartas = document.getElementById("universoCartas");
const cancionPrimera = document.getElementById("cancionPrimera");

let sobreAbierto = false;
let cartaAbierta = false;
let primeraCartaAbierta = false;

// PRIMER TOQUE: ABRIR SOBRE

sobreContenedor.addEventListener("click", function () {

    if (sobreAbierto) return;

    sobreAbierto = true;

    sobreContenedor.classList.add("abierto");

    textoSobre.textContent = "Toca la carta, mi niña 🤍";

});

// SEGUNDO TOQUE: DESPLEGAR INTRODUCCIÓN

carta.addEventListener("click", function (evento) {

    evento.stopPropagation();

    if (!sobreAbierto || cartaAbierta) return;

    cartaAbierta = true;

    carta.classList.add("desplegada");

    textoSobre.textContent = "Una carta escrita para ti 🤍";

});

// ABRIR PRIMERA CARTA

botonPrimeraCarta.addEventListener("click", async function (evento) {

    evento.stopPropagation();

    if (primeraCartaAbierta) return;

    primeraCartaAbierta = true;

    portada.hidden = true;
    universoCartas.hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    cancionPrimera.currentTime = 0;

    try {
        await cancionPrimera.play();
    } catch (error) {
        console.log("No se pudo reproducir la canción:", error);
    }

});
