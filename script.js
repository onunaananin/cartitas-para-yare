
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
    overflow: hidden;
}

.pequeno-titulo {
    font-family: Arial, sans-serif;
    font-size: 11px;
    letter-spacing: 4px;
    margin-bottom: 30px;
    color: #9b7770;
}

h1 {
    font-size: clamp(38px, 8vw, 58px);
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

.sobre {
    margin-top: 45px;
    width: 180px;
    height: 125px;
    background: #d6a6a0;
    border: 1px solid #b47e79;
    position: relative;
    cursor: pointer;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%);
    transition: transform 0.3s ease;
}

.sobre:hover {
    transform: translateY(-6px) rotate(-2deg);
}

.corazon {
    color: #fff4e8;
    font-size: 35px;
}

.texto-sobre {
    color: #fff4e8;
    font-size: 13px;
    margin-top: 5px;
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



