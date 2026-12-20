
document.addEventListener("DOMContentLoaded", function () {

    const boton = document.getElementById("irPrimeraCarta");
    const portada = document.getElementById("portada");
    const universo = document.getElementById("universoCartas");
    const audio = document.getElementById("cancionPrimera");

    boton.addEventListener("click", function () {

        portada.style.display = "none";
        universo.hidden = false;
        universo.style.display = "block";

        audio.src = "https://onunaananin.github.io/cartitas-para-yare/Los%20Aut%C3%A9nticos%20Decadentes%20-%20Loco%20(Tu%20Forma%20De%20Ser).mp3";

        audio.load();

        const reproduccion = audio.play();

        if (reproduccion !== undefined) {
            reproduccion.catch(function (error) {
                console.error("Error de reproducción:", error);
            });
        }

    });

});
