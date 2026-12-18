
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
// 3. PRIMER TOQUE: ABRIR SOBRE
// =================================

sobreContenedor.addEventListener("click", function () {

    if (sobreAbierto) return;

    sobreAbierto = true;

    sobreContenedor.classList.add("abierto");

    textoSobre.textContent = "Toca la carta, mi niña 🤍";

});

// =================================
// 4. SEGUNDO TOQUE: ABRIR CARTA
// =================================

carta.addEventListener("click", function (evento) {

    evento.stopPropagation();

    if (!sobreAbierto || cartaAbierta) return;

    cartaAbierta = true;

    carta.classList.add("desplegada");

    textoSobre.textContent = "Una carta escrita para ti 🤍";

});
