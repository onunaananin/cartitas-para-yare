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

    // =====================================
    // CALENDARIO DE DESBLOQUEO
    // HORARIO DE CIUDAD DE MÉXICO
    // =====================================

    const unDia = 24 * 60 * 60 * 1000;
    const fechasDesbloqueo = [];

    // La carta 1 siempre está desbloqueada.
    // Cartas 2 a 11: del 21 al 30 de diciembre,
    // todos los días a las 9:00 a. m.

    for (let numero = 0; numero < 10; numero++) {

        fechasDesbloqueo.push(
            Date.UTC(2026, 11, 21, 15, 0, 0) + (numero * unDia)
        );

    }

    // Carta 12: 31 de diciembre a las 9:00 a. m.
    fechasDesbloqueo.push(
        Date.UTC(2026, 11, 31, 15, 0, 0)
    );

    function obtenerCartasDesbloqueadas() {

        const ahora = Date.now();

        // La primera carta siempre permanece abierta.
        return 1 + fechasDesbloqueo.filter(
            fecha => ahora >= fecha
        ).length;

    }

    // =====================================
    // TÍTULOS
    // =====================================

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
        "Gracias por nuestra historia. 🤍",
        "Si pudiera pedir un deseo… 🤍",
        "Mi última carta, pero no mi último sentimiento. 🤍"
    ];

    // =====================================
    // CANCIONES
    // =====================================

    const canciones = {

        1: "https://onunaananin.github.io/cartitas-para-yare/Los%20Aut%C3%A9nticos%20Decadentes%20-%20Loco%20(Tu%20Forma%20De%20Ser).mp3",
        2: "https://onunaananin.github.io/cartitas-para-yare/Mon-Laferte-Flaco.mp3.mp3",
        3: "https://onunaananin.github.io/cartitas-para-yare/La%20Rondalla%20De%20Saltillo%20-%20%C2%BFHasta%20D%C3%B3nde%20Te%20Quiero_.mp3",
        4: "https://onunaananin.github.io/cartitas-para-yare/Mon%20Laferte%20-%20Amor%20Completo.mp3",
        5: "https://onunaananin.github.io/cartitas-para-yare/Latin%20Mafia%20-%20vivo%20si%20me%20exiges.mp3",
        6: "https://onunaananin.github.io/cartitas-para-yare/Luis%20Miguel%20-%20Motivos.mp3",
        7: "https://raw.githubusercontent.com/onunaananin/cartitas-para-yare/main/Leah%20Nobel%20-%20Beginning%20Middle%20End%20(From%20The%20Netflix%20Film%20_To%20All%20The%20Boys_%20Always%20and%20Forever_).mp3",
        8: "https://raw.githubusercontent.com/onunaananin/cartitas-para-yare/main/Strawberry%20Guy%20-%20Mrs%20Magic%20(Strings%20Version).mp3",
        9: "https://raw.githubusercontent.com/onunaananin/cartitas-para-yare/main/Carla%20Morrison%20-%20Compartir.mp3",
        10: "https://raw.githubusercontent.com/onunaananin/cartitas-para-yare/main/Drake%20-%20Yebba%E2%80%99s%20Heartbreak.mp3",
        11: "https://raw.githubusercontent.com/onunaananin/cartitas-para-yare/main/Marca%20MP%20-%20Recuerda.mp3",
        12: "https://raw.githubusercontent.com/onunaananin/cartitas-para-yare/main/La%20Misma%20Gente%20-%20T%C3%BA%20y%20Yo%20(Original).mp3"

    };

    // =====================================
    // SOBRE INTRODUCTORIO
    // =====================================

    let sobreAbierto = false;
    let cartaDesplegada = false;

    contenedorSobre.addEventListener("click", (evento) => {

        if (evento.target.closest("#irPrimeraCarta")) {
            return;
        }

        if (!sobreAbierto) {

            sobreAbierto = true;
            contenedorSobre.classList.add("abierto");

            textoSobre.textContent = "Toca la carta para abrirla 🤍";

            return;
        }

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

        actualizarUniverso(true);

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
    // FORMATO DE FECHA
    // =====================================

    function formatoFecha(fecha) {

        return new Intl.DateTimeFormat("es-MX", {
            timeZone: "America/Mexico_City",
            day: "numeric",
            month: "long",
            hour: "numeric",
            minute: "2-digit",
            hour12: true
        }).format(new Date(fecha));

    }

    // =====================================
    // CONTADOR
    // =====================================

    function actualizarContador() {

        const desbloqueadas = obtenerCartasDesbloqueadas();

        if (desbloqueadas >= totalCartas) {

            contadorTexto.textContent =
                "Doce pedacitos de nuestra historia. Una historia que siempre tendrá algo más que contar. 🤍";

            return;

        }

        // La siguiente fecha corresponde a la siguiente
        // carta que todavía no está desbloqueada.
        const siguienteFecha = fechasDesbloqueo[desbloqueadas - 1];
        const diferencia = siguienteFecha - Date.now();

        const dias = Math.floor(
            diferencia / (1000 * 60 * 60 * 24)
        );

        const horas = Math.floor(
            (diferencia % (1000 * 60 * 60 * 24)) /
            (1000 * 60 * 60)
        );

        const minutos = Math.floor(
            (diferencia % (1000 * 60 * 60)) /
            (1000 * 60)
        );

        const segundos = Math.floor(
            (diferencia % (1000 * 60)) / 1000
        );

        contadorTexto.textContent =
            `La siguiente carta se desbloquea el ${formatoFecha(siguienteFecha)}. Falta: ${dias} días, ${horas} horas, ${minutos} minutos y ${segundos} segundos. 🤍`;

    }

    // =====================================
    // CREAR SOBRES
    // =====================================

    function crearSobres() {

        sobresGrid.innerHTML = "";

        const cartasDisponibles = obtenerCartasDesbloqueadas();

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
            nombre.textContent =
                `Carta ${String(numero).padStart(2, "0")}`;

            const estado = document.createElement("span");
            estado.className = "estado-sobre";
            estado.textContent = disponible
                ? "Abrir carta"
                : "Próximamente";

            sobre.append(icono, nombre, estado);

            sobre.disabled = !disponible;

            if (disponible) {

                sobre.addEventListener("click", () => {
                    abrirCarta(numero);
                });

            }

            sobresGrid.appendChild(sobre);

        }

    }

    // =====================================
    // ACTUALIZAR UNIVERSO
    // =====================================

    let ultimaCantidadDesbloqueada = -1;

    function actualizarUniverso(forzarSobres = false) {

        const cartasDisponibles = obtenerCartasDesbloqueadas();

        progresoTexto.textContent =
            `${cartasDisponibles} de ${totalCartas} cartas desbloqueadas`;

        barraProgreso.style.width =
            `${(cartasDisponibles / totalCartas) * 100}%`;

        // Solo reconstruir sobres si cambió la cantidad
        // de cartas desbloqueadas o si se solicita forzar.

        if (
            forzarSobres ||
            cartasDisponibles !== ultimaCantidadDesbloqueada
        ) {

            crearSobres();
            ultimaCantidadDesbloqueada = cartasDisponibles;

        }

        actualizarContador();

    }

    // =====================================
    // ABRIR CARTAS
    // =====================================

    function abrirCarta(numero) {

        const cartasDisponibles = obtenerCartasDesbloqueadas();

        if (numero > cartasDisponibles) {
            actualizarUniverso(true);
            return;
        }

        detenerCancion();

        document.querySelectorAll(".contenido-carta").forEach((carta) => {
            carta.hidden = true;
        });

        const cartaSeleccionada =
            document.getElementById(`contenidoCarta${numero}`);

        if (!cartaSeleccionada) return;

        cartaSeleccionada.hidden = false;

        reproducirCancion(numero);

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

        actualizarUniverso();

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

    // Revisar el contador cada segundo.
    // Los sobres solo se reconstruyen cuando cambia
    // el número de cartas desbloqueadas.

    setInterval(() => {

        if (!universo.hidden) {
            actualizarUniverso();
        }

    }, 1000);

});
