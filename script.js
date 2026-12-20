
document.addEventListener("DOMContentLoaded", function () {

    const portada = document.getElementById("portada");
    const universo = document.getElementById("universoCartas");

    const contenedorSobre = document.getElementById("abrirSobre");
    const cartaIntro = document.getElementById("carta");
    const textoSobre = document.getElementById("textoSobre");

    const botonPrimeraCarta = document.getElementById("irPrimeraCarta");

    const listaCartas = document.getElementById("listaCartas");
    const lectorCartas = document.getElementById("lectorCartas");
    const sobresGrid = document.getElementById("sobresGrid");

    const volverCartas = document.getElementById("volverCartas");

    const reproductor = document.getElementById("reproductor");

    const progresoTexto = document.getElementById("progresoTexto");
    const barraProgreso = document.getElementById("barraProgreso");
    const contadorTexto = document.getElementById("contadorTexto");

    const DURACION_DIA = 24 * 60 * 60 * 1000;

    const CLAVE_INICIO = "universoYareInicioV1";

    let intervaloContador = null;


    /* CANCIONES */

    const canciones = {
        1: "https://onunaananin.github.io/cartitas-para-yare/Los%20Aut%C3%A9nticos%20Decadentes%20-%20Loco%20(Tu%20Forma%20De%20Ser).mp3",

        2: "https://onunaananin.github.io/cartitas-para-yare/Mon-Laferte-Flaco.mp3"
    };


    /* ABRIR SOBRE DE BIENVENIDA */

    let pasoSobre = 0;

    contenedorSobre.addEventListener("click", function (evento) {

        if (evento.target.closest("#irPrimeraCarta")) {
            return;
        }

        if (pasoSobre === 0) {

            contenedorSobre.classList.add("abierto");
            textoSobre.textContent = "Toca la carta para leerla";

            pasoSobre = 1;

        } else if (pasoSobre === 1) {

            cartaIntro.classList.add("desplegada");
            textoSobre.textContent = "Bienvenida, mi niña 🤍";

            pasoSobre = 2;

        }

    });


    /* BOTÓN PARA ENTRAR AL UNIVERSO */

    botonPrimeraCarta.addEventListener("click", function (evento) {

        evento.stopPropagation();

        portada.style.display = "none";

        universo.hidden = false;
        universo.style.display = "block";

        mostrarUniverso();
        actualizarUniverso();

    });


    /* OBTENER FECHA DE INICIO */

    function obtenerInicio() {

        const guardado = localStorage.getItem(CLAVE_INICIO);

        if (!guardado) {
            return null;
        }

        const fecha = Number(guardado);

        if (!Number.isFinite(fecha) || fecha <= 0) {
            return null;
        }

        return fecha;

    }


    /* CALCULAR CARTAS DESBLOQUEADAS */

    function cartasDesbloqueadas() {

        const inicio = obtenerInicio();

        if (!inicio) {
            return 1;
        }

        const tiempoTranscurrido = Date.now() - inicio;

        if (tiempoTranscurrido < 0) {
            return 1;
        }

        const dias = Math.floor(tiempoTranscurrido / DURACION_DIA);

        return Math.min(12, dias + 1);

    }


    /* INICIAR EL CONTADOR AL ABRIR LA PRIMERA CARTA */

    function iniciarContador() {

        if (!obtenerInicio()) {

            localStorage.setItem(CLAVE_INICIO, String(Date.now()));

        }

    }


    /* CREAR LOS DOCE SOBRES */

    function crearSobres() {

        sobresGrid.innerHTML = "";

        for (let numero = 1; numero <= 12; numero++) {

            const disponible = numero <= cartasDesbloqueadas();

            const boton = document.createElement("button");

            boton.type = "button";

            boton.className = disponible
                ? "sobre-mini disponible"
                : "sobre-mini bloqueado";

            boton.disabled = !disponible;

            const icono = document.createElement("span");
            icono.className = "icono-sobre";
            icono.textContent = disponible ? "✉" : "🔒";

            const nombre = document.createElement("span");
            nombre.className = "nombre-sobre";
            nombre.textContent = "Carta " + String(numero).padStart(2, "0");

            const estado = document.createElement("span");
            estado.className = "estado-sobre";
            estado.textContent = disponible ? "Disponible" : "Por abrir";

            boton.appendChild(icono);
            boton.appendChild(nombre);
            boton.appendChild(estado);

            if (disponible) {

                boton.addEventListener("click", function () {
                    abrirCarta(numero);
                });

            }

            sobresGrid.appendChild(boton);

        }

    }


    /* ACTUALIZAR PROGRESO Y CONTADOR */

    function actualizarUniverso() {

        const disponibles = cartasDesbloqueadas();

        progresoTexto.textContent =
            disponibles + " de 12 cartas disponibles";

        barraProgreso.style.width =
            (disponibles / 12 * 100) + "%";

        crearSobres();

        const inicio = obtenerInicio();

        if (!inicio) {

            contadorTexto.textContent =
                "Tu primera carta espera por ti. 🤍";

            return;

        }

        if (disponibles >= 12) {

            contadorTexto.textContent =
                "Las doce cartas están disponibles. 🤍";

            return;

        }

        const siguienteDesbloqueo =
            inicio + disponibles * DURACION_DIA;

        const restante = Math.max(0, siguienteDesbloqueo - Date.now());

        const horas = Math.floor(restante / (60 * 60 * 1000));

        const minutos = Math.floor(
            (restante % (60 * 60 * 1000)) / (60 * 1000)
        );

        const segundos = Math.floor(
            (restante % (60 * 1000)) / 1000
        );

        contadorTexto.textContent =
            "Tu siguiente carta llegará en " +
            String(horas).padStart(2, "0") + ":" +
            String(minutos).padStart(2, "0") + ":" +
            String(segundos).padStart(2, "0");

    }


    /* MOSTRAR EL UNIVERSO */

    function mostrarUniverso() {

        listaCartas.hidden = false;
        lectorCartas.hidden = true;

        actualizarUniverso();

        if (intervaloContador) {
            clearInterval(intervaloContador);
        }

        intervaloContador = setInterval(function () {
            actualizarUniverso();
        }, 1000);

    }


    /* ABRIR UNA CARTA */

    function abrirCarta(numero) {

        if (numero > cartasDesbloqueadas()) {
            return;
        }

        if (numero === 1) {

            iniciarContador();

        }

        listaCartas.hidden = true;
        lectorCartas.hidden = false;

        ocultarTodasLasCartas();

        let carta;

        if (numero === 1) {

            carta = document.getElementById("contenidoCarta1");

        } else if (numero === 2) {

            carta = document.getElementById("contenidoCarta2");

        } else {

            carta = document.getElementById("contenidoCartaPendiente");

            document.getElementById("numeroCartaPendiente").textContent =
                "CARTA " + String(numero).padStart(2, "0");

            document.getElementById("tituloCartaPendiente").textContent =
                "Un pedacito de mi corazón 🤍";

        }

        carta.hidden = false;

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });


        /* CAMBIAR CANCIÓN */

        if (canciones[numero]) {

            reproductor.src = canciones[numero];

            reproductor.load();

            const reproduccion = reproductor.play();

            if (reproduccion !== undefined) {

                reproduccion.catch(function (error) {

                    console.error("Error de reproducción:", error);

                });

            }

        } else {

            reproductor.pause();
            reproductor.removeAttribute("src");
            reproductor.load();

        }

    }


    /* OCULTAR TODAS LAS CARTAS */

    function ocultarTodasLasCartas() {

        document.querySelectorAll(".contenido-carta").forEach(function (carta) {

            carta.hidden = true;

        });

    }


    /* VOLVER A LOS SOBRES */

    volverCartas.addEventListener("click", function () {

        mostrarUniverso();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });


    /* ACTUALIZACIÓN INICIAL */

    actualizarUniverso();

});
