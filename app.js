const mazo = document.getElementById("mazo");
const progreso = document.getElementById("progreso");
const botonAtras = document.getElementById("atras");
const botonSiguiente = document.getElementById("siguiente");
const visor = document.getElementById("visor");
const visorFoto = document.getElementById("visor-foto");
const visorPie = document.getElementById("visor-pie");
const visorCerrar = document.querySelector(".visor-cerrar");

const cartas = [];
const animacionesFoto = [
  "ppt-volar-izquierda",
  "ppt-volar-derecha",
  "ppt-volar-abajo",
  "ppt-rebote",
  "ppt-zoom",
  "ppt-giro",
  "ppt-balanceo",
  "ppt-caer",
  "ppt-espiral",
  "ppt-latido",
  "ppt-ruleta",
  "ppt-explosion",
  "ppt-onda",
  "ppt-cortina",
  "ppt-salto"
];
let indice = 0;
let animando = false;
let animacionActual = 0;

document.title = CONTENIDO.titulo;

cartas.push(crearPortada());
CONTENIDO.meses
  .filter((mes) => mes.fotos.length > 0)
  .forEach((mes) => cartas.push(crearMes(mes)));
cartas.push(crearCierre());

cartas.forEach((carta) => mazo.appendChild(carta));
mostrarCarta(0, "ninguna");

botonAtras.addEventListener("click", () => mover(-1));
botonSiguiente.addEventListener("click", () => mover(1));

document.addEventListener("keydown", (evento) => {
  if (!visor.hidden) {
    if (evento.key === "Escape") cerrarVisor();
    return;
  }
  if (evento.key === "ArrowRight") mover(1);
  if (evento.key === "ArrowLeft") mover(-1);
});

let toqueX = null;
mazo.addEventListener("touchstart", (evento) => {
  toqueX = evento.changedTouches[0].clientX;
}, { passive: true });
mazo.addEventListener("touchend", (evento) => {
  if (toqueX === null) return;
  const delta = evento.changedTouches[0].clientX - toqueX;
  if (delta < -50) mover(1);
  if (delta > 50) mover(-1);
  toqueX = null;
}, { passive: true });

function crearPortada() {
  const carta = document.createElement("article");
  carta.className = "tarjeta portada";
  carta.innerHTML = `
    <p class="etiqueta"></p>
    <h1></h1>
    <p class="subtitulo"></p>
    <p class="intro"></p>
    <p class="rango"></p>
  `;
  carta.querySelector(".etiqueta").textContent = CONTENIDO.etiqueta;
  carta.querySelector("h1").textContent = CONTENIDO.titulo;
  carta.querySelector(".subtitulo").textContent = CONTENIDO.subtitulo;
  carta.querySelector(".intro").textContent = CONTENIDO.intro;
  carta.querySelector(".rango").textContent = CONTENIDO.fechaInicio + " → el día que te la dé";
  return carta;
}

function crearMes(mes) {
  const carta = document.createElement("article");
  carta.className = "tarjeta" + (mes.fotos.length === 0 ? " sin-fotos" : "");

  const bloqueTexto = document.createElement("div");
  bloqueTexto.className = "tarjeta-texto";
  bloqueTexto.innerHTML = `
    <p class="periodo"></p>
    <h2></h2>
    <p class="texto"></p>
  `;
  bloqueTexto.querySelector(".periodo").textContent = mes.periodo;
  bloqueTexto.querySelector("h2").textContent = mes.titulo;
  bloqueTexto.querySelector(".texto").textContent = mes.texto;
  carta.appendChild(bloqueTexto);

  if (mes.fotos.length > 0) {
    const galeria = document.createElement("div");
    const cantidad = mes.fotos.length;
    galeria.className = "fotos " + (cantidad === 1 ? "una" : "collage collage-" + cantidad);

    mes.fotos.forEach((foto) => {
      const figura = document.createElement("figure");
      figura.className = "foto";

      const imagen = document.createElement("img");
      imagen.src = foto.archivo;
      imagen.alt = foto.pie || mes.titulo;

      const pie = document.createElement("figcaption");
      pie.textContent = foto.pie || "";

      figura.append(imagen, pie);
      figura.addEventListener("click", () => abrirVisor(foto.archivo, foto.pie || mes.titulo));
      galeria.appendChild(figura);
    });

    carta.appendChild(galeria);
  }

  return carta;
}

function crearCierre() {
  const carta = document.createElement("article");
  carta.className = "tarjeta cierre";
  carta.innerHTML = `
    <p class="etiqueta">primer año de novios</p>
    <h2></h2>
    <p class="cierre-apertura"></p>
    <div class="cierre-cuerpo"></div>
  `;
  carta.querySelector("h2").textContent = CONTENIDO.cierreTitulo;
  carta.querySelector(".cierre-apertura").textContent = CONTENIDO.cierreApertura || "";
  const cuerpo = carta.querySelector(".cierre-cuerpo");
  (CONTENIDO.cierreTexto || "").split(/\n\s*\n/).filter(Boolean).forEach((parrafo) => {
    const p = document.createElement("p");
    p.className = "texto";
    p.textContent = parrafo;
    cuerpo.appendChild(p);
  });
  return carta;
}

function mover(paso) {
  if (animando) return;
  const siguiente = indice + paso;
  if (siguiente < 0 || siguiente >= cartas.length) return;
  mostrarCarta(siguiente, paso > 0 ? "adelante" : "atras");
}

function mostrarCarta(nuevoIndice, direccion) {
  const actual = cartas[indice];
  const siguiente = cartas[nuevoIndice];

  cartas.forEach((carta) => {
    carta.classList.remove("activa", "sale-izquierda", "sale-derecha", "entra-izquierda", "entra-derecha");
  });

  if (direccion === "ninguna") {
    siguiente.classList.add("activa");
  } else {
    animando = true;
    actual.classList.add("activa", direccion === "adelante" ? "sale-izquierda" : "sale-derecha");
    siguiente.classList.add("activa", direccion === "adelante" ? "entra-derecha" : "entra-izquierda");
    window.setTimeout(() => {
      actual.classList.remove("activa", "sale-izquierda", "sale-derecha");
      siguiente.classList.remove("entra-derecha", "entra-izquierda");
      animando = false;
    }, 320);
  }

  indice = nuevoIndice;
  progreso.textContent = (indice + 1) + " / " + cartas.length;
  botonAtras.disabled = indice === 0;
  botonSiguiente.disabled = indice === cartas.length - 1;
  botonSiguiente.textContent = indice === 0 ? "Empezar" : "Siguiente";
  siguiente.scrollTop = 0;
}

function abrirVisor(src, pie) {
  const animacion = animacionesFoto[animacionActual % animacionesFoto.length];
  animacionActual += 1;

  visorFoto.className = "";
  visorPie.className = "";
  visorFoto.src = src;
  visorFoto.alt = pie;
  visorPie.textContent = pie;
  visor.hidden = false;
  visor.classList.remove("flash");

  void visorFoto.offsetWidth;
  visor.classList.add("flash");
  visorFoto.classList.add(animacion);
  visorPie.classList.add("ppt-pie");
}

function cerrarVisor() {
  visor.hidden = true;
  visorFoto.src = "";
  visorFoto.className = "";
  visorPie.className = "";
  visor.classList.remove("flash");
}

visorCerrar.addEventListener("click", cerrarVisor);
visor.addEventListener("click", (evento) => {
  if (evento.target === visor) cerrarVisor();
});
