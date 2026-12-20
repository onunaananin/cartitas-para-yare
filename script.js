
document.addEventListener("DOMContentLoaded", function () {

    // ==========================================
    // ELEMENTOS PRINCIPALES
    // ==========================================

    const portada = document.getElementById("portada");
    const universo = document.getElementById("universoCartas");

    const contenedorSobre = document.getElementById("abrirSobre");
    const cartaIntro = document.getElementById("carta");
    const textoSobre = document.getElementById("textoSobre");
    const botonPrimeraCarta = document.getElementById("irPrimeraCarta");

    const lectorCartas = document.getElementById("lectorCartas");
    const botonVolver = document.getElementById("volverCartas");

    const sobresGrid = document.getElementById("sobresGrid");
    const reproductor = document.getElementById("reproductor");

    const progresoTexto = document.getElementById("progresoTexto");
    const barraProgreso = document.getElementById("barraProgreso");
    const contadorTexto = document.getElementById("contadorTexto");

    // ==========================================
    // CONFIGURACIÓN
    // ==========================================

    const totalCartas = 12;
    const cartasTerminadas = 9;

    const titulosCartas = [
        "El comienzo de nosotros 🤍",
        "Lo que me haces sentir",
        "Hasta dónde te quiero",
        "Amor completo",
        "Contigo me siento más",
        "Mis motivos para amarte",
        "Nuestro principio, medio y final",
        "Un universo llamado tú",
        "Todo lo que sueño vivir a tu lado",
        "Un pedacito de mi corazón",
        "Lo que todavía quiero contarte",
        "Siempre habrá algo más que decirte"
    ];

    // ==========================================
    // CANCIONES
    // ==========================================

    const canciones = {
        1: "https://onunaananin.github.io/cartitas-para-yare/Los%20Aut%C3%A9nticos%20Decadentes%20-%20Loco%20(Tu%20Forma%20De%20Ser).mp3",

        2: "https://onunaananin.github.io/cartitas-para-yare/Mon-Laferte-Flaco.mp3.mp3",

        3: "https://onunaananin.github.io/cartitas-para-yare/La%20Rondalla%20De%20Saltillo%20-%20%C2%BFHasta%20D%C3%B3nde%20Te%20Quiero_.mp3",

        4: "https://onunaananin.github.io/cartitas-para-yare/Mon%20Laferte%20-%20Amor%20Completo.mp3",

        5: "https://onunaananin.github.io/cartitas-para-yare/Latin%20Mafia%20-%20vivo%20si%20me%20exiges.mp3",

        6: "https://onunaananin.github.io/cartitas-para-yare/Luis%20Miguel%20-%20Motivos.mp3",

        7: "https://raw.githubusercontent.com/onunaananin/cartitas-para-yare/main/Leah%20Nobel%20-%20Beginning%20Middle%20End%20(From%20The%20Netflix%20Film%20_To%20All%20The%20Boys_%20Always%20and%20Forever_).mp3",

        8: "https://raw.githubusercontent.com/onunaananin/cartitas-para-yare/main/Strawberry%20Guy%20-%20Mrs%20Magic%20(Strings%20Version).mp3",

        9: "https://raw.githubusercontent.com/onunaananin/cartitas-para-yare/main/Carla%20Morrison%20-%20Compartir.mp3"
    };

    // ==========================================
    // SOBRE DE LA PORTADA
    // ==========================================

    if (contenedorSobre && cartaIntro) {

        contenedorSobre.addEventListener("click", function (evento) {

            // Evita que el botón de continuar active el sobre.
            if (evento.target.closest("#irPrimeraCarta")) {
                return;
            }

            // Primer clic: abrir la solapa.
            if (!contenedorSobre.classList.contains("abierto")) {

                contenedorSobre.classList.add("abierto");

                if (textoSobre) {
                    textoSobre.textContent = "Toca la carta para abrirla 🤍";
                }

                return;
            }

            // Segundo clic: desplegar la carta.
            if (!cartaIntro.classList.contains("desplegada")) {

                cartaIntro.classList.add("desplegada");

                if (textoSobre) {
                    textoSobre.textContent = "Una pequeña historia para ti...";
                }

            }

        });

    }

    // ==========================================
    // ENTRAR AL UNIVERSO DE CARTAS
    // ==========================================

    if (botonPrimeraCarta) {

        botonPrimeraCarta.addEventListener("click", function (evento) {

            evento.stopPropagation();

            if (portada) {
                portada.hidden = true;
            }

            if (universo) {
                universo.hidden = false;
            }

            actualizarUniverso();

        });

    }

    // ==========================================
    // DETENER MÚSICA
    // ==========================================

    function detenerCancion() {

        if (!reproductor) return;

        reproductor.pause();
        reproductor.currentTime = 0;
        reproductor.removeAttribute("src");
        reproductor.load();

    }

    // ==========================================
    // REPRODUCIR MÚSICA
    // ==========================================

    function reproducirCancion(numero) {

        detenerCancion();

        if (!reproductor || !canciones[numero]) {
            return;
        }

        reproductor.src = canciones[numero];
        reproductor.load();

        reproductor.play().catch(function (error) {
            console.log("No se pudo reproducir la canción:", error);
        });

    }

    // ==========================================
    // CREAR LOS 12 SOBRES
    // ==========================================

    function crearSobres() {

        if (!sobresGrid) return;

        sobresGrid.innerHTML = "";

        for (let i = 1; i <= totalCartas; i++) {

            const sobre = document.createElement("button");

            sobre.type = "button";
            sobre.className = "sobre-mini";

            if (i <= cartasTerminadas) {
                sobre.classList.add("disponible");
            } else {
                sobre.classList.add("bloqueado");
            }

            const icono = document.createElement("span");
            icono.className = "icono-sobre";
            icono.textContent = i <= cartasTerminadas ? "♡" : "✉";

            const nombre = document.createElement("span");
            nombre.className = "nombre-sobre";
            nombre.textContent = "Carta " + String(i).padStart(2, "0");

            const estado = document.createElement("span");
            estado.className = "estado-sobre";

            estado.textContent = i <= cartasTerminadas
                ? "Abrir carta"
                : "Próximamente";

            sobre.appendChild(icono);
            sobre.appendChild(nombre);
            sobre.appendChild(estado);

            sobre.addEventListener("click", function () {
                abrirCarta(i);
            });

            sobresGrid.appendChild(sobre);

        }

    }

    // ==========================================
    // ACTUALIZAR PROGRESO
    // ==========================================

    function actualizarUniverso() {

        if (progresoTexto) {
            progresoTexto.textContent =
                cartasTerminadas + " de " + totalCartas + " cartas preparadas 🤍";
        }

        if (barraProgreso) {
            barraProgreso.style.width =
                (cartasTerminadas / totalCartas * 100) + "%";
        }

        if (contadorTexto) {
            contadorTexto.textContent =
                "Nueve pedacitos de nuestra historia, con otros tres por escribir.";
        }

        crearSobres();

    }

    // ==========================================
    // ABRIR UNA CARTA
    // ==========================================

    function abrirCarta(numero) {

        detenerCancion();

        // Ocultar todas las cartas.
        document.querySelectorAll(".contenido-carta").forEach(function (carta) {
            carta.hidden = true;
        });

        const pendiente = document.getElementById("contenidoCartaPendiente");

        if (pendiente) {
            pendiente.hidden = true;
        }

        // Mostrar la carta seleccionada.
        const cartaSeleccionada =
            document.getElementById("contenidoCarta" + numero);

        if (numero <= cartasTerminadas && cartaSeleccionada) {

            cartaSeleccionada.hidden = false;
            reproducirCancion(numero);

        } else if (pendiente) {

            pendiente.hidden = false;

        }

        // Cambiar de pantalla.
        if (universo) {
            universo.hidden = true;
        }

        if (lectorCartas) {
            lectorCartas.hidden = false;
        }

    }

    // ==========================================
    // VOLVER A LOS SOBRES
    // ==========================================

    if (botonVolver) {

        botonVolver.addEventListener("click", function () {

            detenerCancion();

            document.querySelectorAll(".contenido-carta").forEach(function (carta) {
                carta.hidden = true;
            });

            const pendiente = document.getElementById("contenidoCartaPendiente");

            if (pendiente) {
                pendiente.hidden = true;
            }

            if (lectorCartas) {
                lectorCartas.hidden = true;
            }

            if (universo) {
                universo.hidden = false;
            }

        });

    }

    // ==========================================
    // INICIO
    // ==========================================

    detenerCancion();

});
