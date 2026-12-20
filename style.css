
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    min-height: 100vh;
    background: #e9dfd2;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 25px;
    color: #55443d;
    font-family: Georgia, serif;
}

.portada {
    position: relative;
    width: 100%;
    max-width: 650px;
    min-height: 650px;
    padding: 75px 30px;
    background: #f8f0e5;
    border: 1px solid #d8c8b5;
    box-shadow: 5px 8px 25px #8b796344;
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    overflow: visible;
}

.pequeno-titulo {
    font-family: Arial, sans-serif;
    font-size: 11px;
    letter-spacing: 4px;
    margin-bottom: 30px;
    color: #9b7770;
}

h1 {
    font-size: clamp(34px, 8vw, 58px);
    line-height: 1.2;
    font-weight: normal;
    transform: rotate(-2deg);
}

h1 span {
    color: #a96e75;
    font-style: italic;
}

.dedicatoria {
    margin-top: 30px;
    font-size: 17px;
    line-height: 1.8;
    max-width: 340px;
}

/* SOBRE */

.sobre-contenedor {
    position: relative;
    margin-top: 45px;
    width: 280px;
    display: flex;
    flex-direction: column;
    align-items: center;
}

.sobre {
    position: relative;
    width: 220px;
    height: 145px;
    flex-shrink: 0;
    perspective: 1000px;
    isolation: isolate;
}

.parte-trasera {
    position: absolute;
    inset: 0;
    background: #c58f8a;
    border: 1px solid #b47e79;
    border-radius: 3px;
    z-index: 1;
}

.bolsillo {
    position: absolute;
    inset: 0;
    background: #d6a6a0;
    clip-path: polygon(
        0 35%,
        50% 75%,
        100% 35%,
        100% 100%,
        0 100%
    );
    z-index: 4;
}

.solapa {
    position: absolute;
    inset: 0;
    background: #c58f8a;
    clip-path: polygon(0 0, 100% 0, 50% 65%);
    transform-origin: top center;
    transform: rotateX(0deg);
    backface-visibility: hidden;
    z-index: 5;
    transition: transform 0.8s ease;
}

.sello {
    position: absolute;
    top: 48%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 43px;
    height: 43px;
    border-radius: 50%;
    background: #a96e75;
    color: #fff4e8;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 23px;
    z-index: 6;
    box-shadow: 1px 2px 5px #75504b55;
    transition: opacity 0.4s ease, transform 0.4s ease;
}

/* CARTA DE INTRODUCCIÓN */

.carta-saliendo {
    position: absolute;
    left: 50%;
    top: 20px;
    width: 190px;
    height: 120px;
    padding: 12px;
    background: #fff8ed;
    border: 1px solid #e3d4c3;
    box-shadow: 2px 3px 8px #8b796344;
    transform: translate(-50%, 0);
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    z-index: 2;

    transition:
        top 0.9s ease,
        width 0.8s ease,
        height 0.8s ease,
        transform 0.8s ease,
        opacity 0.5s ease,
        visibility 0s linear 0.9s;
}

.carta-contenido {
    height: 100%;
    overflow-y: auto;
    padding: 8px 10px 15px;
    font-family: Georgia, serif;
    color: #80645e;
    text-align: center;
    font-size: 12px;
    line-height: 1.7;
}

.carta-contenido .saludo {
    font-size: 19px;
    font-weight: bold;
    margin: 0;
    padding-top: 5px;
}

.contenido-completo {
    display: none;
}

.contenido-completo p {
    margin-bottom: 15px;
}

.contenido-completo span {
    display: block;
    margin-top: 18px;
    font-style: italic;
}

/* BOTÓN PARA PASAR A LA PRIMERA CARTA */

.boton-carta {
    display: block;
    margin: 25px auto 10px;
    padding: 12px 20px;
    border: none;
    border-radius: 25px;
    background: #b77e80;
    color: white;
    font-family: Georgia, serif;
    font-size: 13px;
    cursor: pointer;
    transition: 0.3s ease;
}

.boton-carta:hover {
    background: #985f66;
    transform: scale(1.04);
}

/* ABRIR SOBRE */

.sobre-contenedor.abierto .sello {
    opacity: 0;
    transform: translate(-50%, -50%) scale(0.5);
    pointer-events: none;
}

.sobre-contenedor.abierto .solapa {
    transform: rotateX(180deg);
}

.sobre-contenedor.abierto .carta-saliendo {
    top: -55px;
    opacity: 1;
    visibility: visible;
    pointer-events: auto;
    z-index: 7;
    transform: translate(-50%, 0) rotate(-3deg);
}

/* DESPLEGAR INTRODUCCIÓN */

.carta-saliendo.desplegada {
    top: -180px;
    width: 280px;
    height: 350px;
    transform: translate(-50%, 0) rotate(0deg);
    z-index: 8;
}

.carta-saliendo.desplegada .contenido-completo {
    display: block;
}

.carta-saliendo.desplegada .saludo {
    margin-bottom: 18px;
}

/* TEXTOS DE PORTADA */

.texto-sobre {
    margin-top: 15px;
    font-size: 14px;
    color: #98766d;
    font-style: italic;
}

.nota {
    margin-top: 35px;
    font-size: 14px;
    font-style: italic;
    color: #98766d;
}

.decoracion {
    position: absolute;
    color: #b98583;
    font-size: 35px;
}

.decoracion-1 {
    top: 35px;
    left: 35px;
    transform: rotate(-15deg);
}

.decoracion-2 {
    top: 65px;
    right: 45px;
    font-size: 42px;
    transform: rotate(15deg);
}

.decoracion-3 {
    bottom: 45px;
    left: 55px;
}

/* PRIMERA CARTA */

.universo-cartas {
    display: none;
    width: 100%;
    max-width: 650px;
    min-height: 650px;
    padding: 35px 25px;
    background: #f8f0e5;
    border: 1px solid #d8c8b5;
    box-shadow: 5px 8px 25px #8b796344;
    animation: aparecerCarta 1s ease;
}

.primera-carta {
    max-width: 540px;
    margin: auto;
    padding: 25px 20px;
    background: #fff8ed;
    border: 1px solid #e3d4c3;
    box-shadow: 2px 3px 12px #8b796322;
    color: #80645e;
}

.numero-carta {
    text-align: center;
    font-family: Arial, sans-serif;
    font-size: 10px;
    letter-spacing: 3px;
    color: #a77b78;
    margin-bottom: 22px;
}

.primera-carta h2 {
    text-align: center;
    font-size: clamp(25px, 6vw, 34px);
    font-weight: normal;
    color: #a96e75;
    margin-bottom: 15px;
}

.separador {
    text-align: center;
    color: #bd8a87;
    margin-bottom: 28px;
}

.texto-primera-carta {
    font-size: 15px;
    line-height: 1.9;
    text-align: left;
}

.texto-primera-carta p {
    margin-bottom: 20px;
}

.texto-primera-carta .despedida {
    text-align: center;
    color: #a96e75;
    font-size: 17px;
    font-style: italic;
}

.final-carta {
    text-align: center;
    margin-top: 30px;
    color: #a77b78;
    font-style: italic;
}

@keyframes aparecerCarta {
    from {
        opacity: 0;
        transform: translateY(20px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

/* MÓVILES */

@media (max-width: 600px) {
    body {
        padding: 15px;
        align-items: flex-start;
    }

    .portada {
        min-height: 650px;
        padding: 55px 20px;
    }

    h1 {
        font-size: 39px;
    }

    .dedicatoria {
        font-size: 15px;
    }

    .carta-saliendo.desplegada {
        width: min(280px, 85vw);
    }

    .universo-cartas {
        padding: 20px 12px;
    }

    .primera-carta {
        padding: 25px 17px;
    }

    .texto-primera-carta {
        font-size: 14px;
    }
}
