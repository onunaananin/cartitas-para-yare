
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

    let pasoSobre = 0;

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


    // CANCIONES DE LAS CARTAS

    const canciones = {

        1: "https://onunaananin.github.io/cartitas-para-yare/Los%20Aut%C3%A9nticos%20Decadentes%20-%20Loco%20(Tu%20Forma%20De%20Ser).mp3",

        2: "https://onunaananin.github.io/cartitas-para-yare/Mon-Laferte-Flaco.mp3.mp3",

        3: "https://onunaananin.github.io/cartitas-para-yare/La%20Rondalla%20De%20Saltillo%20-%20%C2%BFHasta%20D%C3%B3nde%20Te%20Quiero_.mp3",

        4: "https://onunaananin.github.io/cartitas-para-yare/Mon%20Laferte%20-%20Amor%20Completo.mp3",

        5: "https://onunaananin.github.io/cartitas-para-yare/Latin%20Mafia%20-%20vivo%20si%20me%20exiges.mp3",

        6: "https://onunaananin.github.io/cartitas-para-yare/Luis%20Miguel%20-%20Motivos.mp3",

        7: "https://raw.githubusercontent.com/onunaananin/cartitas-para-yare/main/Leah%20Nobel%20-%20Beginning%20Middle%20End%20(From%20The%20Netflix%20Film%20_To%20All%20The%20Boys_%20Always%20and%20Forever_).mp3",

        8: "https://raw.githubusercontent.com/onunaananin/cartitas-para-yare/main/Strawberry%20Guy%20-%20Mrs%20Magic%20(Strings%20Version).mp3"

    };


    // DETENER LA CANCIÓN ACTUAL

    function detenerCancion() {

        reproductor.pause();
        reproductor.currentTime = 0;
        reproductor.removeAttribute("src");
        reproductor.load();

    }


    // ABRIR EL SOBRE DE INTRODUCCIÓN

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


    // ENTRAR AL UNIVERSO DE CARTAS

    botonPrimeraCarta.addEventListener("click", function (evento) {

        evento.stopPropagation();

        detenerCancion();

        portada.style.display = "none";
        universo.hidden = false;
        universo.style.display = "block";

        mostrarUniverso();

        window.scrollTo({ top: 0, behavior: "smooth" });

    });


    // CREAR LOS DOCE SOBRES

    function crearSobres() {

        sobresGrid.innerHTML = "";

        for (let numero = 1; numero <= 12; numero++) {

            const boton = document.createElement("button");

            boton.type = "button";
            boton.className = "sobre-mini disponible";
            boton.disabled = false;

            boton.style.opacity = "1";
            boton.style.cursor = "pointer";
            boton.style.filter = "none";

            const icono = document.createElement("span");
            icono.className = "icono-sobre";
            icono.textContent = "✉";

            const nombre = document.createElement("span");
            nombre.className = "nombre-sobre";
            nombre.textContent = "Carta " + String(numero).padStart(2, "0");

            const estado = document.createElement("span");
            estado.className = "estado-sobre";
            estado.textContent = "Disponible";

            boton.append(icono, nombre, estado);

            boton.addEventListener("click", function () {

                abrirCarta(numero);

            });

            sobresGrid.appendChild(boton);

        }

    }


    // ACTUALIZAR EL UNIVERSO

    function actualizarUniverso() {

        progresoTexto.textContent = "12 de 12 cartas disponibles";

        barraProgreso.style.width = "100%";

        crearSobres();

        contadorTexto.textContent =
            "Todas nuestras cartitas están esperando por ti. 🤍";

    }


    function mostrarUniverso() {

        listaCartas.hidden = false;
        lectorCartas.hidden = true;

        actualizarUniverso();

    }


    // ABRIR UNA CARTA

    function abrirCarta(numero) {

        detenerCancion();

        listaCartas.hidden = true;
        lectorCartas.hidden = false;

        ocultarTodasLasCartas();

        let carta;

        if (numero === 1) {

            carta = document.getElementById("contenidoCarta1");

        } else if (numero === 2) {

            carta = document.getElementById("contenidoCarta2");

        } else if (numero === 3) {

            carta = document.getElementById("contenidoCarta3");

        } else if (numero === 4) {

            carta = document.getElementById("contenidoCarta4");

        } else if (numero === 5) {

            carta = document.getElementById("contenidoCarta5");

        } else if (numero === 6) {

            carta = document.getElementById("contenidoCarta6");

        } else if (numero === 7) {

            carta = document.getElementById("contenidoCarta7");

        } else if (numero === 8) {

            carta = document.getElementById("contenidoCarta8");

        } else {

            carta = document.getElementById("contenidoCartaPendiente");

            document.getElementById("numeroCartaPendiente").textContent =
                "CARTA " + String(numero).padStart(2, "0");

            document.getElementById("tituloCartaPendiente").textContent =
                "Un pedacito de mi corazón 🤍";

        }

        if (!carta) {

            console.error("No se encontró el contenido de la carta " + numero);
            return;

        }

        carta.hidden = false;

        window.scrollTo({ top: 0, behavior: "smooth" });


        // REPRODUCIR LA CANCIÓN DE LA CARTA

        if (canciones[numero]) {

            reproductor.src = canciones[numero];

            reproductor.volume = 1;
            reproductor.muted = false;

            reproductor.load();

            const reproduccion = reproductor.play();

            if (reproduccion !== undefined) {

                reproduccion.catch(function (error) {

                    console.error(
                        "No se pudo reproducir la canción:",
                        error
                    );

                });

            }

        }

    }


    // OCULTAR TODAS LAS CARTAS

    function ocultarTodasLasCartas() {

        document.querySelectorAll(".contenido-carta").forEach(function (carta) {

            carta.hidden = true;

        });

    }


    // DETENER LA CANCIÓN AL REGRESAR

    document.addEventListener("click", function (evento) {

        const boton = evento.target.closest("#volverCartas");

        if (!boton) return;

        detenerCancion();

    }, true);


    volverCartas.addEventListener("click", function () {

        mostrarUniverso();

        window.scrollTo({ top: 0, behavior: "smooth" });

    });


    // INICIAR EL UNIVERSO

    actualizarUniverso();

});
