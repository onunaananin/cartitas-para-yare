
document.addEventListener("DOMContentLoaded", () => {
    const boton = document.getElementById("irPrimeraCarta");
    const portada = document.getElementById("portada");
    const universoCartas = document.getElementById("universoCartas");
    const cancion = document.getElementById("cancionPrimera");

    if (!boton || !portada || !universoCartas || !cancion) {
        console.error("No se encontraron todos los elementos necesarios.");
        return;
    }

    boton.addEventListener("click", async (evento) => {
        evento.preventDefault();
        evento.stopPropagation();

        portada.style.display = "none";
        universoCartas.hidden = false;
        universoCartas.style.display = "block";

        cancion.volume = 0.8;

        try {
            await cancion.play();
            console.log("La canción comenzó a reproducirse.");
        } catch (error) {
            console.error("No se pudo reproducir la canción:", error);
        }
    });
});
