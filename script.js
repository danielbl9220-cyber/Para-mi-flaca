// ===============================
// CONTADOR
// ===============================

const fechaInicio = new Date(2015, 9, 1); // 1 de octubre de 2015 (mes 9 = octubre)

function actualizarContador() {

    const hoy = new Date();

    let años = hoy.getFullYear() - fechaInicio.getFullYear();
    let meses = hoy.getMonth() - fechaInicio.getMonth();
    let dias = hoy.getDate() - fechaInicio.getDate();

    if (dias < 0) {

        meses--;

        const ultimoMes = new Date(
            hoy.getFullYear(),
            hoy.getMonth(),
            0
        ).getDate();

        dias += ultimoMes;

    }

    if (meses < 0) {

        años--;
        meses += 12;

    }

    document.getElementById("contador").innerHTML = `

        <div class="item">
            <h1>${años}</h1>
            <span>Años</span>
        </div>

        <div class="item">
            <h1>${meses}</h1>
            <span>Meses</span>
        </div>

        <div class="item">
            <h1>${dias}</h1>
            <span>Días</span>
        </div>

    `;

}

actualizarContador();


// ===============================
// CORAZONES FLOTANDO
// ===============================

const contenedor = document.querySelector(".hearts");

function crearCorazon() {

    const corazon = document.createElement("div");

    corazon.classList.add("heart");

    corazon.innerHTML = "❤";

    corazon.style.left = Math.random() * 100 + "%";

    corazon.style.fontSize = (12 + Math.random() * 18) + "px";

    corazon.style.animationDuration = (8 + Math.random() * 8) + "s";

    contenedor.appendChild(corazon);

    setTimeout(() => {

        corazon.remove();

    }, 16000);

}

setInterval(crearCorazon, 500);


// ===============================
// APARICIÓN SUAVE
// ===============================

document.body.style.opacity = "0";

window.onload = () => {

    document.body.style.transition = "opacity 1.5s";

    document.body.style.opacity = "1";

};