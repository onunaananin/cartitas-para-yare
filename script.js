
// =================================
// 1. ELEMENTOS
// =================================

const sobreContenedor = document.getElementById("abrirSobre");
const carta = document.getElementById("carta");
const textoSobre = document.getElementById("textoSobre");

// =================================
// 2. ESTADOS
// =================================

let sobreAbierto = false;
let cartaAbierta = false;

// =================================
// 3. ABRIR EL SOBRE
// =================================

sobreContenedor.addEventListener("click", function () {

    // Primera interacción
    if (!sobreAbierto) {

        sobreAbierto = true;

        sobreContenedor.classList.add("abierto");

        textoSobre.textContent =
            "Toca la carta, mi niña 🤍";

        return;
    }

});

// =================================
// 4. DESPLEGAR LA CARTA
// =================================

carta.addEventListener("click", function (evento) {

    // Evitar que el clic se propague al sobre
    evento.stopPropagation();

    // La carta solo puede abrirse
    // después de que salga del sobre
    if (!sobreAbierto || cartaAbierta) {
        return;
    }

    cartaAbierta = true;

    carta.classList.add("desplegada");

    textoSobre.textContent =
        "Una carta escrita para ti 🤍";

});
