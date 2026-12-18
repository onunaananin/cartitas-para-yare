
const sobre = document.getElementById("abrirSobre");

sobre.addEventListener("click", function () {
    sobre.innerHTML = `
        <span class="corazon">♥</span>
        <span class="texto-sobre">Muy pronto, mi niña...</span>
    `;

    sobre.style.transform = "scale(1.08) rotate(-3deg)";

    setTimeout(() => {
        sobre.style.transform = "scale(1)";
    }, 300);
});



