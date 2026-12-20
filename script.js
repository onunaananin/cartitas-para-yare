
document.addEventListener("DOMContentLoaded", function () {

    const boton = document.getElementById("irPrimeraCarta");
    const portada = document.getElementById("portada");
    const universoCartas = document.getElementById("universoCartas");
    const cancion = document.getElementById("cancionPrimera");

    if (!boton || !portada || !universoCartas || !cancion) {
        console.error("Falta algún elemento de la página.");
        return;
    }

    boton.addEventListener("click", function (evento) {

        evento.preventDefault();
        evento.stopPropagation();

        portada.style.display = "none";
        universoCartas.hidden = false;
        universoCartas.style.display = "block";

        cancion.currentTime = 0;

        cancion.play().then(function () {
            console.log("¡La canción está sonando!");
        }).catch(function (error) {
            console.error("Error al reproducir:", error);
            alert("No se pudo reproducir la canción. Revisa el archivo MP3.");
        });

    });

});
