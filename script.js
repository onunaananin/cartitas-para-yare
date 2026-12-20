
document.addEventListener("DOMContentLoaded", function () {

    // ELEMENTOS PRINCIPALES

    const portada = document.getElementById("portada");
    const universo = document.getElementById("universoCartas");

    const contenedorSobre = document.getElementById("abrirSobre");
    const cartaIntro = document.getElementById("carta");
    const textoSobre = document.getElementById("textoSobre");

    const botonPrimeraCarta = document.getElementById("irPrimeraCarta");

    const listaCartas = document.getElementById("listaCartas");
    const lector = document.getElementById("lectorCartas");
    const botonVolver = document.getElementById("volverCartas");

    const sobresGrid = document.getElementById("sobresGrid");
    const reproductor = document.getElementById("reproductor");

    const progresoTexto = document.getElementById("progresoTexto");
    const barraProgreso = document.getElementById("barraProgreso");
    const contadorTexto = document.getElementById("contadorTexto");

    let pasoSobre = 0;

    // CANCIONES DE CADA CARTA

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


    // DETENER CANCIÓN

    function detenerCancion() {

        if (!reproductor) return;

        reproductor.pause();
        reproductor.currentTime = 0;
        reproductor.removeAttribute("src");
        reproductor.load();

    }


    // REPRODUCIR CANCIÓN

    function reproducirCancion(numero) {

        detenerCancion();

        const cancion = canciones[numero];

        if (!cancion || !reproductor) return;

        reproductor.src = cancion;
        reproductor.load();

        reproductor.play().catch(function (error) {

            console.log("No se pudo reproducir la canción:", error);

        });

    }


    // SOBRE DE INTRODUCCIÓN

    if (contenedorSobre) {

        contenedorSobre.addEventListener("click", function (evento) {

            if (evento.target.closest("#irPrimeraCarta")) return;

            pasoSobre++;

            if (pasoSobre === 1) {

                textoSobre.textContent = "Un pequeño universo para ti 🤍";

            }

            else if (pasoSobre === 2) {

                textoSobre.textContent = "Con todo mi amor, para Yare 💗";

            }

            else if (pasoSobre >= 3) {

                if (cartaIntro) {
                    cartaIntro.classList.add("mostrar");
                }

                textoSobre.textContent = "Lee mi cartita, mi niña 💌";

            }

        });

    }


    // ENTRAR AL UNIVERSO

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


    // CREAR LOS 12 SOBRES

    function crearSobres() {

        if (!sobresGrid) return;

        sobresGrid.innerHTML = "";

        for (let i = 1; i <= 12; i++) {

            const sobre = document.createElement("button");

            sobre.type = "button";
            sobre.className = "sobre";

            sobre.innerHTML = `
                <span class="numeroSobre">
                    ${String(i).padStart(2, "0")}
                </span>

                <span class="iconoSobre">
                    💌
                </span>
            `;

            sobre.addEventListener("click", function () {

                abrirCarta(i);

            });

            sobresGrid.appendChild(sobre);

        }

    }


    // ACTUALIZAR PROGRESO

    function actualizarUniverso() {

        if (progresoTexto) {

            progresoTexto.textContent = "9 de 12 cartas disponibles";

        }

        if (barraProgreso) {

            barraProgreso.style.width = "75%";

        }

        if (contadorTexto) {

            contadorTexto.textContent =
                "Nueve pedacitos de mi corazón esperan por ti. 🤍";

        }

        crearSobres();

    }


    // OCULTAR TODAS LAS CARTAS

    function ocultarTodasLasCartas() {

        document.querySelectorAll(".contenido-carta").forEach(function (carta) {

            carta.hidden = true;
            carta.style.display = "";

        });

    }


    // ABRIR UNA CARTA

    function abrirCarta(numero) {

        ocultarTodasLasCartas();

        let carta = document.getElementById("contenidoCarta" + numero);

        // CARTAS QUE TODAVÍA NO EXISTEN

        if (numero > 9) {

            carta = document.getElementById("contenidoCartaPendiente");

            const numeroPendiente =
                document.getElementById("numeroCartaPendiente");

            const tituloPendiente =
                document.getElementById("tituloCartaPendiente");

            if (numeroPendiente) {

                numeroPendiente.textContent =
                    "CARTA " + String(numero).padStart(2, "0");

            }

            if (tituloPendiente) {

                tituloPendiente.textContent =
                    "Un pedacito de mi corazón todavía por descubrir 🤍";

            }

        }

        // MOSTRAR CARTA

        if (carta) {

            carta.hidden = false;
            carta.style.display = "block";

        }

        // CAMBIAR PANTALLA

        if (universo) {
            universo.hidden = true;
        }

        if (lector) {
            lector.hidden = false;
        }

        // REPRODUCIR CANCIÓN CORRESPONDIENTE

        if (numero <= 9) {

            reproducirCancion(numero);

        } else {

            detenerCancion();

        }

        // SUBIR AL INICIO DEL LECTOR

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }


    // VOLVER A LOS SOBRES

    if (botonVolver) {

        botonVolver.addEventListener("click", function () {

            detenerCancion();

            ocultarTodasLasCartas();

            if (lector) {
                lector.hidden = true;
            }

            if (universo) {
                universo.hidden = false;
            }

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    // INICIAR UNIVERSO

    actualizarUniverso();

});
