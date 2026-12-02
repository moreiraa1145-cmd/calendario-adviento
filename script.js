
const YEAR = 2026;

// Cambia a true para probar todas las puertas sin esperar a su fecha.
const MODO_PRUEBA = false;

const regalos = [
    {
        titulo: "Comienza nuestra Navidad ❤️",
        mensaje: "Mi amor, este hermoso mes por fin comenzó. Y no es un mes cualquiera, porque es el mes en el que empezó todo lo nuestro. Sé que es tu mes favorito y quiero que sepas que deseo que lo disfrutemos muchísimo, que creemos recuerdos hermosos y que cada día tenga algo especial para nosotros. Apenas estamos comenzando esta pequeña aventura navideña. Te amo. ❤️",
        tipo: "carta"
    },
    {
        titulo: "Una sorpresa para ti",
        mensaje: "Este mes esta lleno de sorpresas y esta es una de ellas, tienes que estar pendiente en tu hora de almuerzo.",
        tipo: "globo"
    },
    {
        titulo: "Un cupón para nosotros",
        mensaje: "Este dia hay un cupon que nos permite, pasar juntos y disfrutar mucho, te amo mi cielito lindo. (valido para hoy)",
        tipo: "cupon"
    },
    {
        titulo: "Una noche especial",
        mensaje: "Este dia habra un cupon para pasar en la tola en la noche.",
        tipo: "cupon"
    },
    {
        titulo: "Nuestro primer beso",
        mensaje: " El dia de nuestro primer beso, un dia demasiado especialy que cada vez quelo recuerdo me hace sentir mariposas",
        tipo: "foto"
    },
    {
        titulo: "Una canción para ti",
        mensaje: "cancion aque nap ZzZz",
        tipo: "cancion"
    },
    {
        titulo: "Un premio sorpresa",
        mensaje: "Este cupon te permite reclamar un premio sorpresa",
        tipo: "cupon"
    },
    {
        titulo: "Nuestra casita de jengibre",
        mensaje: "cupon para hacer una casita de jengibre juntos",
        tipo: "cupon"
    },
    {
        titulo: "Tú haces especiales mis días",
        mensaje: "Miamor este dia es tan especial como todos los dias que pasamos juntos,pq tu haces mis dias especiales y no necesito regalossi te tengo a mi lado te amo mucho.",
        tipo: "carta"
    },
    {
        titulo: "Un deseo para ti",
        mensaje: "cupon para reclamar loque desees",
        tipo: "cupon"
    },
    {
        titulo: "Día de pijamas",
        mensaje: "este cupon te permite tener un date de dia de pijamas juntos",
        tipo: "cupon"
    },
    {
        titulo: "Mi media naranja 🍊",
        mensaje: "La mitad del calendario, asi como eres mi media naranja miamor, eres lo mejor que tengo mi querubin hermosa",
        tipo: "carta"
    },
    {
        titulo: "Una cita sorpresa",
        mensaje: "cupon para tener una cita sorpresa",
        tipo: "cupon"
    },
    {
        titulo: "Una playlist para ti",
        mensaje: "Reclamar una playlist sorpresa",
        tipo: "cupon"
    },
    {
        titulo: "Abrazos infinitos",
        mensaje: "este cupon te permite pedir los abrazos que quieras hasta el proximo 15 de diciembre",
        tipo: "cupon"
    },
    {
        titulo: "Otro premio sorpresa",
        mensaje: "cupon para reclamar un premio sorpresa",
        tipo: "cupon"
    },
    {
        titulo: "Chocolate caliente",
        mensaje: "cupon para tener una cita de chocolate caliente",
        tipo: "cupon"
    },
    {
        titulo: "Un audio especial",
        mensaje: "cupon para reclamar un audio",
        tipo: "cupon"
    },
    {
        titulo: "Un día pet friendly",
        mensaje: "cupon para tener un dia pet friendly",
        tipo: "cupon"
    },
    {
        titulo: "Tarde de juegos",
        mensaje: "cupon para tener una tarde de juegos",
        tipo: "cupon"
    },
    {
        titulo: "Películas navideñas",
        mensaje: "cupon para reclamar un dia de peliculas navideñas",
        tipo: "cupon"
    },
    {
        titulo: "Un detalle sorpresa",
        mensaje: "tendras un detalle sorpresa",
        tipo: "cupon"
    },
    {
        titulo: "Antes de Navidad",
        mensaje: "antes del 24 miamor, ya son visperas de navidad, y aunque no pasaremos juntos, prometo verte asi sea 5 minutos.",
        tipo: "carta"
    },
    {
        titulo: "Nuestra sorpresa navideña",
        mensaje: "cupon para reclamar la sorpresa navideña",
        tipo: "cupon"
    }
];

// Clases para variar el tamaño de las puertas.
const layout = [
    "", "", "big", "", "", "tall",
    "", "big", "", "", "tall", "",
    "tall", "", "big", "", "", "",
    "", "big", "", "tall", "", "big"
];

const doorsContainer = document.getElementById("doors");
const modal = document.getElementById("modal");
const modalDay = document.getElementById("modal-day");
const modalTitle = document.getElementById("modal-title");
const modalContent = document.getElementById("modal-content");
const closeModal = document.getElementById("close-modal");

const hoy = new Date();

function fechaDisponible(dia) {
    if (MODO_PRUEBA) return true;

    const fechaActual = new Date(
        hoy.getFullYear(),
        hoy.getMonth(),
        hoy.getDate()
    );

    const fechaPuerta = new Date(YEAR, 11, dia);

    return fechaActual >= fechaPuerta;
}

function crearPuertas() {
    regalos.forEach((regalo, index) => {
        const dia = index + 1;
        const disponible = fechaDisponible(dia);

        const puerta = document.createElement("button");
        puerta.className = "door";
        puerta.type = "button";

        if (layout[index]) {
            puerta.classList.add(layout[index]);
        }

        puerta.innerHTML = `
            <span class="door-number">${dia}</span>
            <span class="door-lock">
                ${disponible ? "✦ Abrir ✦" : "🔒"}
            </span>
        `;

        puerta.disabled = !disponible;

        if (disponible) {
            puerta.addEventListener("click", () => {
                abrirRegalo(dia);
                puerta.classList.add("opened");
            });
        }

        doorsContainer.appendChild(puerta);
    });
}

function abrirRegalo(dia) {
    const regalo = regalos[dia - 1];

    modalDay.textContent = `DÍA ${dia} DE DICIEMBRE`;
    modalTitle.textContent = regalo.titulo;

    modalContent.innerHTML = "";

    if (regalo.tipo === "carta") {
        mostrarCarta(regalo);
    } else if (regalo.tipo === "globo") {
        mostrarGlobo(regalo);
    } else if (regalo.tipo === "foto") {
        mostrarFoto(regalo);
    } else if (regalo.tipo === "cancion") {
        mostrarCancion(regalo);
    } else {
        mostrarCupon(regalo);
    }

    modal.classList.add("show");
    document.body.style.overflow = "hidden";
}

function mostrarCarta(regalo) {
    const carta = document.createElement("div");
    carta.className = "letter";

    carta.innerHTML = `
        <div class="letter-heart">❤️</div>
        <p>${escaparHTML(regalo.mensaje)}</p>
    `;

    modalContent.appendChild(carta);
}

function mostrarGlobo(regalo) {
    const globo = document.createElement("div");

    globo.innerHTML = `
        <div class="snow-globe"></div>
        <div class="globe-base"></div>
        <p>${escaparHTML(regalo.mensaje)}</p>
    `;

    modalContent.appendChild(globo);
}

function mostrarFoto(regalo) {
    const imagen = document.createElement("img");

    imagen.src = "foto-primer-beso.jpeg";
    imagen.alt = "Nuestro primer beso";
    imagen.className = "memory-photo";

    imagen.onerror = () => {
        imagen.style.display = "none";

        const aviso = document.createElement("p");
        aviso.textContent =
            "No se encontró la foto. Revisa que el archivo se llame foto-primer-beso.jpeg y esté en la misma carpeta que index.html.";

        modalContent.appendChild(aviso);
    };

    const mensaje = document.createElement("p");
    mensaje.textContent = regalo.mensaje;
    mensaje.className = "photo-caption";

    modalContent.appendChild(imagen);
    modalContent.appendChild(mensaje);
}

function mostrarCancion(regalo) {
    const tarjeta = document.createElement("div");
    tarjeta.className = "song-card";

    tarjeta.innerHTML = `
        <div class="song-icon">🎧</div>
        <h3>Aquel Nap ZzZz</h3>
        <p>Rauw Alejandro</p>
        <a
            class="song-link"
            href="https://open.spotify.com/search/Aquel%20Nap%20ZzZz%20Rauw%20Alejandro"
            target="_blank"
            rel="noopener noreferrer"
        >
            Escuchar canción ♫
        </a>
    `;

    modalContent.appendChild(tarjeta);

    const mensaje = document.createElement("p");
    mensaje.textContent = regalo.mensaje;
    modalContent.appendChild(mensaje);
}

function mostrarCupon(regalo) {
    const cupon = document.createElement("div");
    cupon.className = "coupon";

    cupon.innerHTML = `
        <div class="coupon-icon">🎁</div>
        <div class="coupon-label">CUPÓN ESPECIAL</div>
        <p>${escaparHTML(regalo.mensaje)}</p>
    `;

    modalContent.appendChild(cupon);
}

function escaparHTML(texto) {
    const elemento = document.createElement("div");
    elemento.textContent = texto;
    return elemento.innerHTML;
}

function cerrarVentana() {
    modal.classList.remove("show");
    document.body.style.overflow = "";
}

closeModal.addEventListener("click", cerrarVentana);

modal.addEventListener("click", (evento) => {
    if (evento.target === modal) {
        cerrarVentana();
    }
});

document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape") {
        cerrarVentana();
    }
});

// Crear nieve decorativa.
function crearNieve() {
    const contenedor = document.getElementById("snow");
    const copos = 45;

    for (let i = 0; i < copos; i++) {
        const copo = document.createElement("span");

        copo.className = "snowflake";
        copo.textContent = Math.random() > 0.5 ? "❄" : "·";

        copo.style.left = `${Math.random() * 100}%`;
        copo.style.animationDuration = `${7 + Math.random() * 12}s`;
        copo.style.animationDelay = `${Math.random() * 10}s`;
        copo.style.fontSize = `${8 + Math.random() * 12}px`;
        copo.style.opacity = `${0.3 + Math.random() * 0.6}`;

        contenedor.appendChild(copo);
    }
}

crearPuertas();
crearNieve();
