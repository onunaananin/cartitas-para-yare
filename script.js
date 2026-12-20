
document.addEventListener("DOMContentLoaded", () => {

    // ELEMENTOS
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

    const totalCartas = 12;
    const cartasDisponibles = 9;

    // TÍTULOS DE LAS CARTAS
    const titulos = [
        "Lo que más me gusta de ti 💗",
        "Cómo supe que eras la indicada 🤍",
        "¿Cuánto te amo? 💗",
        "Qué nos hace ser nosotros 🤍",
        "Contigo me siento más 💗",
        "En cualquier universo, tú. 🤍",
        "Aquel 24 de enero 🤍",
        "Perdón, mi niña. 🤍",
        "Todo lo que sueño vivir a tu lado. 💗",
        "Un pedacito de mi corazón 🤍",
        "Lo que todavía quiero contarte 🤍",
        "Siempre habrá algo más que decirte 💗"
    ];

    // CANCIONES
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

    // =====================================
    // SOBRE INTRODUCTORIO
    // =====================================

    let sobreAbierto = false;
    let cartaDesplegada = false;

    contenedorSobre.addEventListener("click", (evento) => {

        // No hacer nada si se pulsa el botón de continuar.
        if (evento.target.closest("#irPrimeraCarta")) {
            return;
        }

        // Primer clic: abrir el sobre.
        if (!sobreAbierto) {

            sobreAbierto = true;
            contenedorSobre.classList.add("abierto");

            textoSobre.textContent = "Toca la carta para abrirla 🤍";

            return;
        }

        // Segundo clic: desplegar la carta.
        if (!cartaDesplegada) {

            cartaDesplegada = true;
            cartaIntro.classList.add("desplegada");

            textoSobre.textContent = "Una pequeña historia para ti...";

        }

    });

    // =====================================
    // ENTRAR AL UNIVERSO
    // =====================================

    botonPrimeraCarta.addEventListener("click", (evento) => {

        evento.stopPropagation();

        portada.hidden = true;
        universo.hidden = false;

        actualizarUniverso();

    });

    // =====================================
    // MÚSICA
    // =====================================

    function detenerCancion() {

        reproductor.pause();
        reproductor.currentTime = 0;
        reproductor.removeAttribute("src");
        reproductor.load();

    }

    function reproducirCancion(numero) {

        detenerCancion();

        if (!canciones[numero]) return;

        reproductor.src = canciones[numero];
        reproductor.load();

        reproductor.play().catch((error) => {
            console.warn("No se pudo reproducir la canción:", error);
        });

    }

    // =====================================
    // CREAR SOBRES
    // =====================================

    function crearSobres() {

        sobresGrid.innerHTML = "";

        for (let numero = 1; numero <= totalCartas; numero++) {

            const sobre = document.createElement("button");

            sobre.type = "button";
            sobre.classList.add("sobre-mini");

            const disponible = numero <= cartasDisponibles;

            sobre.classList.add(
                disponible ? "disponible" : "bloqueado"
            );

            const icono = document.createElement("span");
            icono.className = "icono-sobre";
            icono.textContent = disponible ? "♡" : "✉";

            const nombre = document.createElement("span");
            nombre.className = "nombre-sobre";
            nombre.textContent = `Carta ${String(numero).padStart(2, "0")}`;

            const estado = document.createElement("span");
            estado.className = "estado-sobre";
            estado.textContent = disponible ? "Abrir carta" : "Próximamente";

            sobre.append(icono, nombre, estado);

            sobre.disabled = !disponible;

            if (disponible) {
                sobre.addEventListener("click", () => abrirCarta(numero));
            }

            sobresGrid.appendChild(sobre);

        }

    }

    // =====================================
    // ACTUALIZAR UNIVERSO
    // =====================================

    function actualizarUniverso() {

        progresoTexto.textContent =
            `${cartasDisponibles} de ${totalCartas} cartas preparadas`;

        barraProgreso.style.width =
            `${(cartasDisponibles / totalCartas) * 100}%`;

        contadorTexto.textContent =
            "Nueve pedacitos de nuestra historia, con otros tres por escribir. 🤍";

        crearSobres();

    }

    // =====================================
    // ABRIR CARTAS
    // =====================================

    function abrirCarta(numero) {

        detenerCancion();

        // Ocultar todas las cartas.
        document.querySelectorAll(".contenido-carta").forEach((carta) => {
            carta.hidden = true;
        });

        // Mostrar la carta seleccionada.
        const cartaSeleccionada =
            document.getElementById(`contenidoCarta${numero}`);

        if (numero <= cartasDisponibles && cartaSeleccionada) {

            cartaSeleccionada.hidden = false;
            reproducirCancion(numero);

        } else {

            // Las cartas 10, 11 y 12 comparten el apartado pendiente.
            const pendiente =
                document.getElementById("contenidoCartaPendiente");

            const numeroPendiente =
                document.getElementById("numeroCartaPendiente");

            const tituloPendiente =
                document.getElementById("tituloCartaPendiente");

            pendiente.hidden = false;

            numeroPendiente.textContent =
                `CARTA ${String(numero).padStart(2, "0")} · PRÓXIMAMENTE`;

            tituloPendiente.textContent = titulos[numero - 1];

        }

        document.getElementById("listaCartas").hidden = true;
        lectorCartas.hidden = false;

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }

    // =====================================
    // VOLVER A LOS SOBRES
    // =====================================

    botonVolver.addEventListener("click", () => {

        detenerCancion();

        document.querySelectorAll(".contenido-carta").forEach((carta) => {
            carta.hidden = true;
        });

        lectorCartas.hidden = true;
        document.getElementById("listaCartas").hidden = false;

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

    // =====================================
    // INICIO
    // =====================================

    universo.hidden = true;
    lectorCartas.hidden = true;

    document.querySelectorAll(".contenido-carta").forEach((carta) => {
        carta.hidden = true;
    });

    detenerCancion();

});
