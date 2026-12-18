
const sobre = document.getElementById("abrirSobre");
const textoSobre = sobre.querySelector(".texto-sobre");

sobre.addEventListener("click", function () {

    if (sobre.classList.contains("abierto")) {
        return;
    }

    sobre.classList.add("abierto");

    textoSobre.textContent = "Una carta para ti, mi niña 🤍";

});




