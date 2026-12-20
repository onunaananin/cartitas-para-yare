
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

    let pasoSobre = 0;
    let intervaloContador = null;

    // BOTÓN PARA ABRIR EL SOBRE

    textoSobre.textContent = "Abrir sobre 💌";

    Object.assign(textoSobre.style, {
        cursor: "pointer",
        background: "#b77e80",
        color: "#fff",
        padding: "12px 25px",
        borderRadius: "25px",
        fontStyle: "normal",
        display: "inline-block",
        marginTop: "20px",
        boxShadow: "2px 3px 8px #8b796344"
    });

    // CANCIONES

    const canciones = {
        1: "https://onunaananin.github.io/cartitas-para-yare/Los%20Aut%C3%A9nticos%20Decadentes%20-%20Loco%20(Tu%20Forma%20De%20Ser).mp3",
        2: "https://onunaananin.github.io/cartitas-para-yare/Mon-Laferte-Flaco.mp3"
    };

    // DETENER COMPLETAMENTE LA CANCIÓN

    function detenerCancion() {
        reproductor.pause();
        reproductor.currentTime = 0;
        reproductor.removeAttribute("src");
        reproductor.load();
    }

    // ABRIR SOBRE

    textoSobre.addEventListener("click", function () {

        if (pasoSobre === 0) {
            contenedorSobre.classList.add("abierto");
            textoSobre.textContent = "Desplegar mi carta 🤍";
            pasoSobre = 1;

        } else if (pasoSobre === 1) {
            cartaIntro.classList.add("desplegada");
            textoSobre.textContent = "Bienvenida, mi niña 🤍";
            pasoSobre = 2;
        }

    });

    contenedorSobre.addEventListener("click", function (evento) {

        if (evento.target.closest("#irPrimeraCarta")) return;
        if (evento.target.closest("#textoSobre")) return;

        if (pasoSobre === 0) {
            contenedorSobre.classList.add("abierto");
            textoSobre.textContent = "Desplegar mi carta 🤍";
            pasoSobre = 1;

        } else if (pasoSobre === 1) {
            cartaIntro.classList.add("desplegada");
            textoSobre.textContent = "Bienvenida, mi niña 🤍";
            pasoSobre = 2;
        }

    });

    // ENTRAR AL UNIVERSO

    botonPrimeraCarta.addEventListener("click", function (evento) {

        evento.stopPropagation();

        detenerCancion();

        portada.style.display = "none";
        universo.hidden = false;
        universo.style.display = "block";

        mostrarUniverso();

        window.scrollTo({ top: 0, behavior: "smooth" });

    });

    // FECHA DE INICIO

    function obtenerInicio() {

        const guardado = localStorage.getItem(CLAVE_INICIO);

        if (!guardado) return null;

        const fecha = Number(guardado);

        if (!Number.isFinite(fecha) || fecha <= 0) return null;

        return fecha;
    }

    // CARTAS DESBLOQUEADAS

    function cartasDesbloqueadas() {

        const inicio = obtenerInicio();

        if (!inicio) return 1;

        const dias = Math.floor((Date.now() - inicio) / DURACION_DIA);

        return Math.max(1, Math.min(12, dias + 1));
    }

    function iniciarContador() {

        if (!obtenerInicio()) {
            localStorage.setItem(CLAVE_INICIO, String(Date.now()));
        }

    }

    // CREAR LOS DOCE SOBRES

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

            boton.append(icono, nombre, estado);

            if (disponible) {

                boton.addEventListener("click", function () {
                    abrirCarta(numero);
                });

            }

            sobresGrid.appendChild(boton);

        }

    }

    // ACTUALIZAR CONTADOR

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

        const siguiente = inicio + disponibles * DURACION_DIA;
        const restante = Math.max(0, siguiente - Date.now());

        const horas = Math.floor(restante / 3600000);
        const minutos = Math.floor((restante % 3600000) / 60000);
        const segundos = Math.floor((restante % 60000) / 1000);

        contadorTexto.textContent =
            "Tu siguiente carta llegará en " +
            String(horas).padStart(2, "0") + ":" +
            String(minutos).padStart(2, "0") + ":" +
            String(segundos).padStart(2, "0");

    }

    // MOSTRAR UNIVERSO

    function mostrarUniverso() {

        listaCartas.hidden = false;
        lectorCartas.hidden = true;

        actualizarUniverso();

        if (intervaloContador) {
            clearInterval(intervaloContador);
        }

        intervaloContador = setInterval(actualizarUniverso, 1000);

    }

    // ABRIR CARTA

    function abrirCarta(numero) {

        if (numero > cartasDesbloqueadas()) return;

        if (numero === 1) {
            iniciarContador();
        }

        detenerCancion();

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

        window.scrollTo({ top: 0, behavior: "smooth" });

        if (canciones[numero]) {

            reproductor.src = canciones[numero];
            reproductor.load();

            reproductor.play().catch(function (error) {
                console.error("Error de reproducción:", error);
            });

        }

    }

    // OCULTAR CARTAS

    function ocultarTodasLasCartas() {

        document.querySelectorAll(".contenido-carta").forEach(function (carta) {
            carta.hidden = true;
        });

    }

    // DETENER AUDIO AL PRESIONAR VOLVER

    document.addEventListener("click", function (evento) {

        const boton = evento.target.closest("#volverCartas");

        if (!boton) return;

        detenerCancion();

    }, true);

    // VOLVER A LOS SOBRES

    volverCartas.addEventListener("click", function () {

        mostrarUniverso();

        window.scrollTo({ top: 0, behavior: "smooth" });

    });

    actualizarUniverso();

});
