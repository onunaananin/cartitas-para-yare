
document.addEventListener("DOMContentLoaded", function () {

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

    // ABRIR SOBRE

    sobreContenedor.addEventListener("click", function () {

        if (sobreAbierto) return;

        sobreAbierto = true;
        sobreContenedor.classList.add("abierto");

        textoSobre.textContent = "Toca la carta, mi niña 🤍";

    });

    // DESPLEGAR INTRODUCCIÓN

    carta.addEventListener("click", function (evento) {

        evento.stopPropagation();

        if (!sobreAbierto || cartaAbierta) return;

        cartaAbierta = true;
        carta.classList.add("desplegada");

        textoSobre.textContent = "Una carta escrita para ti 🤍";

    });

    // ABRIR PRIMERA CARTA

    botonPrimeraCarta.addEventListener("click", function (evento) {

        evento.preventDefault();
        evento.stopPropagation();

        if (primeraCartaAbierta) return;

        primeraCartaAbierta = true;

        // OCULTAR PORTADA
        portada.style.display = "none";

        // MOSTRAR PRIMERA CARTA
        universoCartas.hidden = false;
        universoCartas.style.display = "block";

        // SUBIR AL PRINCIPIO
        window.scrollTo(0, 0);

        // REPRODUCIR CANCIÓN
        if (cancionPrimera) {
            cancionPrimera.currentTime = 0;

            cancionPrimera.play().catch(function (error) {
                console.log("No se pudo reproducir la canción:", error);
            });
        }

    });

});
