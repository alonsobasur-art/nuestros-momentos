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

const CATALOGO = [
  "op-sanji.png", "op-chopper.png", "op-luffy.png", "op-zoro.png", "op-nami.png", "op-usopp.png",
  "op-robin.png", "op-franky.png", "op-brook.png", "op-chopper2.png", "op-jinbe.png", "op-ace.png",
  "op-law.png", "op-hancock.png", "op-buggy.png", "op-mihawk.png", "op-crocodile.png",
  "op-doflamingo.png", "op-whitebeard.png", "op-enel.png", "op-tashigi.png", "op-sombrero.png",
  "op-jolly.png", "op-jolly-sanji.png", "op-jolly-zoro.png", "op-jolly-usopp.png",
  "op-jolly-franky.png", "op-jolly-brook.png", "op-logo.png", "op-logo-negro.png",
  "op-wanted-sanji.png", "op-wanted-chopper.png", "op-wanted-zoro.png", "op-wanted-nami.png",
  "op-wanted-robin.png", "op-wanted-franky.png", "op-wanted-jinbe.png", "op-wanted-luffy.png",
  "op-wanted-law.png", "op-wanted-brook.png", "op-wanted-sabo.png", "op-wanted-hancock.png",
  "op-wanted-shanks.png", "op-jolly-nami.png", "op-jolly-robin.png", "op-jolly-chopper.png",
  "mh-draculaura.png", "mh-draculaura-libros.png", "mh-draculaura-g3.png", "mh-draculaura2.png",
  "mh-draculaura3.png", "mh-draculaura-g3b.png", "mh-frankie.png", "mh-clawdeen.png",
  "mh-clawdeen2.png", "mh-lagoona.png", "mh-lagoona2.png", "mh-lagoona-g3.png", "mh-lagoona-g3b.png",
  "mh-cleo.png", "mh-cleo-face.png", "mh-ghoulia.png", "mh-ghoulia2.png", "mh-abbey.png",
  "mh-abbey2.png", "mh-spectra.png", "mh-spectra2.png", "mh-deuce.png", "mh-deuce2.png",
  "mh-clawd.png", "mh-howleen.png", "mh-howleen2.png", "mh-toralei.png", "mh-toralei2.png",
  "mh-venus.png", "mh-venus2.png", "mh-robecca2.png", "mh-rochelle.png", "mh-rochelle2.png",
  "mh-operetta.png", "mh-catty.png", "mh-twyla.png", "mh-twyla2.png", "mh-logo.png", "mh-logo2.png",
  "mh-skullette.png", "mh-skullette-draculaura.png", "mh-skullette-frankie.png",
  "mh-skullette-clawdeen.png", "mh-skullette-cleo.png", "mh-skullette-ghoulia.png",
  "mh-skullette-lagoona.png", "mh-skullette-abbey.png", "mh-skullette-spectra.png",
  "mh-skullette-operetta.png", "mh-skullette-deuce.png", "mh-skullette-clawd.png",
  "mh-skullette-howleen.png", "mh-skullette-toralei.png", "mh-skullette-venus.png",
  "mh-skullette-robecca.png",   "mh-skullette-rochelle.png", "mh-skullette-twyla.png",
  "mh-skullette-catty.png", "mh-holt.png", "mh-nefera.png", "mh-abbey3.png",
  "mh-ghoulia-g3.png", "mh-frankie-g3b.png", "mh-skullette-heath.png",
  "mh-skullette-holt.png", "mh-skullette-jackson.png", "mh-skullette-nefera.png",
  "miku-v2.png", "miku-kei.png", "miku-append.png", "miku-rin.png", "miku-logo.png",
  "miku-logo-en.png", "miku-logo2.png", "vocaloid-logo.png",
  "eva-asuka.png", "eva-asuka2.png", "eva-rei.png", "eva-rei2.png", "eva-shinji.png",
  "eva-misato.png", "eva-02.png", "eva-00b.png", "eva-nerv.png", "eva-nerv2.png",
  "eva-seele.png", "eva-logo.png", "eva-titulo.png",
  "gaga-chromatica.png", "gaga-btw.png", "gaga-btw-logo.png", "gaga-fame.png",
  "gaga-badromance.png", "gaga-poker.png", "gaga-mayhem.png",
  "acdc-logo.png", "acdc-rayo.png", "acdc-highway.png", "acdc-highvoltage.png", "acdc-tnt.png"
];

const ANCHAS = new Set([
  "op-logo.png", "op-logo-negro.png", "mh-logo.png", "mh-logo2.png", "miku-logo.png",
  "miku-logo-en.png", "miku-logo2.png", "vocaloid-logo.png", "eva-logo.png", "eva-titulo.png",
  "eva-nerv2.png", "gaga-chromatica.png", "gaga-btw.png", "gaga-btw-logo.png", "gaga-fame.png",
  "gaga-badromance.png", "gaga-poker.png", "gaga-mayhem.png", "acdc-logo.png"
]);

function giroDe(i) {
  return ((i * 13) % 51) - 25;
}

const FONDO = CATALOGO.map((nombre, i) => {
  const ancha = ANCHAS.has(nombre);
  const lado = i % 4;
  let x;
  let y;
  if (lado === 0) {
    x = (1 + (i % 5) * 2.4) + "%";
    y = (4 + ((i * 7) % 88)) + "%";
  } else if (lado === 1) {
    x = (86 + (i % 5) * 2.2) + "%";
    y = (3 + ((i * 11) % 90)) + "%";
  } else if (lado === 2) {
    x = (8 + ((i * 9) % 80)) + "%";
    y = (0.5 + (i % 4) * 1.6) + "%";
  } else {
    const px = 6 + ((i * 8) % 82);
    x = (px > 28 && px < 72 ? (px < 50 ? 10 : 82) : px) + "%";
    y = (88 + (i % 4) * 2.2) + "%";
  }
  return {
    src: "stickers/" + nombre,
    x,
    y,
    w: ancha ? 108 : 62 + (i % 5) * 8,
    giro: giroDe(i),
    ancha,
    extra: i % 3 !== 0
  };
});

const PEGATINAS = {
  portada: [
    { src: "stickers/op-zoro.png", sitio: "arriba-izq", giro: -12, tam: "grande" },
    { src: "stickers/op-nami.png", sitio: "arriba-der", giro: 11, tam: "grande" },
    { src: "stickers/miku-v2.png", sitio: "abajo-izq", giro: -8, tam: "mediana" },
    { src: "stickers/mh-draculaura.png", sitio: "abajo-der", giro: 9, tam: "grande" },
    { src: "stickers/op-luffy.png", sitio: "lado-izq-alto", giro: -7, tam: "mediana", extra: true },
    { src: "stickers/mh-cleo.png", sitio: "lado-der-alto", giro: 8, tam: "mediana", extra: true },
    { src: "stickers/gaga-chromatica.png", sitio: "lado-izq", giro: 6, tam: "mediana", ancha: true, extra: true },
    { src: "stickers/eva-asuka.png", sitio: "lado-der", giro: -5, tam: "grande", extra: true },
    { src: "stickers/op-jolly.png", sitio: "lado-izq-bajo", giro: -4, tam: "pequena", extra: true },
    { src: "stickers/mh-skullette-frankie.png", sitio: "lado-der-bajo", giro: 10, tam: "pequena", extra: true }
  ],
  marzo: [
    { src: "stickers/op-usopp.png", sitio: "junto-titulo", giro: 12, tam: "mediana" },
    { src: "stickers/gaga-btw.png", sitio: "abajo-der", giro: -9, tam: "mediana", ancha: true },
    { src: "stickers/op-robin.png", sitio: "lado-izq", giro: -6, tam: "mediana", extra: true },
    { src: "stickers/mh-skullette-clawdeen.png", sitio: "lado-der", giro: 8, tam: "pequena", extra: true },
    { src: "stickers/op-chopper2.png", sitio: "hueco-cinco", giro: -11, tam: "grande", extra: true },
    { src: "stickers/miku-logo.png", sitio: "lado-izq-bajo", giro: 5, tam: "pequena", ancha: true, extra: true },
    { src: "stickers/op-jolly-zoro.png", sitio: "arriba-izq", giro: -4, tam: "pequena", extra: true }
  ],
  abril: [
    { src: "stickers/mh-lagoona.png", sitio: "junto-titulo", giro: -10, tam: "mediana" },
    { src: "stickers/op-franky.png", sitio: "abajo-izq", giro: 7, tam: "mediana", extra: true },
    { src: "stickers/mh-skullette-cleo.png", sitio: "hueco-cinco", giro: -8, tam: "mediana", extra: true },
    { src: "stickers/mh-frankie.png", sitio: "lado-izq", giro: 6, tam: "mediana", extra: true },
    { src: "stickers/eva-titulo.png", sitio: "lado-der", giro: -5, tam: "pequena", ancha: true, extra: true },
    { src: "stickers/mh-ghoulia.png", sitio: "lado-der-bajo", giro: 11, tam: "pequena", extra: true },
    { src: "stickers/gaga-poker.png", sitio: "abajo-der", giro: 4, tam: "pequena", ancha: true, extra: true }
  ],
  mayo: [
    { src: "stickers/op-brook.png", sitio: "junto-titulo", giro: 9, tam: "mediana" },
    { src: "stickers/miku-kei.png", sitio: "abajo-der", giro: -7, tam: "mediana", extra: true },
    { src: "stickers/acdc-logo.png", sitio: "abajo-izq", giro: 8, tam: "mediana", ancha: true, extra: true },
    { src: "stickers/eva-rei.png", sitio: "lado-izq", giro: -6, tam: "mediana", extra: true },
    { src: "stickers/mh-abbey.png", sitio: "lado-der", giro: 5, tam: "mediana", extra: true },
    { src: "stickers/op-wanted-zoro.png", sitio: "lado-izq-bajo", giro: -12, tam: "pequena", extra: true },
    { src: "stickers/op-jinbe.png", sitio: "lado-der-alto", giro: 4, tam: "pequena", extra: true }
  ],
  junio: [
    { src: "stickers/op-sanji.png", sitio: "junto-titulo", giro: -8, tam: "mediana" },
    { src: "stickers/mh-draculaura-libros.png", sitio: "cine-izq-alto", giro: 10, tam: "grande" },
    { src: "stickers/mh-spectra.png", sitio: "cine-der-alto", giro: -11, tam: "grande" },
    { src: "stickers/op-nami.png", sitio: "cine-izq", giro: -5, tam: "mediana", extra: true },
    { src: "stickers/gaga-chromatica.png", sitio: "cine-der", giro: 7, tam: "mediana", ancha: true, extra: true },
    { src: "stickers/mh-clawdeen.png", sitio: "cine-izq-bajo", giro: 6, tam: "mediana", extra: true },
    { src: "stickers/eva-asuka2.png", sitio: "cine-der-bajo", giro: -9, tam: "mediana", extra: true },
    { src: "stickers/miku-logo-en.png", sitio: "abajo-izq", giro: 4, tam: "pequena", ancha: true, extra: true },
    { src: "stickers/op-ace.png", sitio: "abajo-der", giro: -13, tam: "pequena", extra: true }
  ],
  agosto: [
    { src: "stickers/op-jolly-sanji.png", sitio: "junto-titulo", giro: 8, tam: "mediana" },
    { src: "stickers/mh-deuce.png", sitio: "abajo-der", giro: -6, tam: "mediana", extra: true },
    { src: "stickers/acdc-logo.png", sitio: "abajo-izq", giro: 9, tam: "mediana", ancha: true, extra: true },
    { src: "stickers/miku-v2.png", sitio: "lado-izq", giro: -7, tam: "mediana", extra: true },
    { src: "stickers/mh-toralei.png", sitio: "lado-der", giro: 5, tam: "mediana", extra: true },
    { src: "stickers/gaga-badromance.png", sitio: "lado-izq-bajo", giro: -4, tam: "pequena", ancha: true, extra: true },
    { src: "stickers/op-law.png", sitio: "lado-der-alto", giro: 11, tam: "pequena", extra: true }
  ],
  noviembre: [
    { src: "stickers/op-chopper.png", sitio: "junto-titulo", giro: 7, tam: "mediana" },
    { src: "stickers/mh-venus.png", sitio: "abajo-der", giro: -8, tam: "mediana" },
    { src: "stickers/op-wanted-luffy.png", sitio: "hueco-siete", giro: 12, tam: "grande", extra: true },
    { src: "stickers/op-hancock.png", sitio: "lado-izq", giro: -5, tam: "mediana", extra: true },
    { src: "stickers/mh-twyla.png", sitio: "lado-der", giro: 6, tam: "mediana", extra: true },
    { src: "stickers/mh-skullette-lagoona.png", sitio: "lado-izq-bajo", giro: 10, tam: "pequena", extra: true },
    { src: "stickers/eva-misato.png", sitio: "abajo-izq", giro: -3, tam: "pequena", extra: true }
  ],
  diciembre: [
    { src: "stickers/op-luffy.png", sitio: "junto-titulo", giro: -9, tam: "mediana" },
    { src: "stickers/mh-skullette.png", sitio: "abajo-izq", giro: 8, tam: "mediana" },
    { src: "stickers/miku-logo-en.png", sitio: "abajo-der", giro: -6, tam: "pequena", ancha: true },
    { src: "stickers/eva-titulo.png", sitio: "lado-der", giro: 5, tam: "pequena", ancha: true, extra: true },
    { src: "stickers/eva-rei2.png", sitio: "lado-izq", giro: -7, tam: "mediana", extra: true },
    { src: "stickers/gaga-fame.png", sitio: "lado-der-bajo", giro: 11, tam: "mediana", ancha: true, extra: true },
    { src: "stickers/op-wanted-nami.png", sitio: "lado-izq-bajo", giro: 4, tam: "pequena", extra: true }
  ],
  cierre: [
    { src: "stickers/mh-draculaura.png", sitio: "arriba-izq", giro: -11, tam: "grande" },
    { src: "stickers/op-zoro.png", sitio: "arriba-der", giro: 8, tam: "grande" },
    { src: "stickers/miku-v2.png", sitio: "abajo-izq", giro: -6, tam: "mediana" },
    { src: "stickers/acdc-logo.png", sitio: "abajo-der", giro: 10, tam: "mediana", ancha: true },
    { src: "stickers/op-robin.png", sitio: "lado-izq-alto", giro: 5, tam: "mediana", extra: true },
    { src: "stickers/mh-clawdeen.png", sitio: "lado-der-alto", giro: -7, tam: "mediana", extra: true },
    { src: "stickers/eva-asuka.png", sitio: "lado-izq", giro: -4, tam: "grande", extra: true },
    { src: "stickers/mh-cleo-face.png", sitio: "lado-der", giro: 9, tam: "mediana", extra: true },
    { src: "stickers/op-jolly-brook.png", sitio: "lado-izq-bajo", giro: -13, tam: "pequena", extra: true },
    { src: "stickers/miku-kei.png", sitio: "lado-der-bajo", giro: 6, tam: "pequena", extra: true },
    { src: "stickers/op-sombrero.png", sitio: "arriba-izq", giro: 12, tam: "pequena", extra: true },
    { src: "stickers/mh-skullette-draculaura.png", sitio: "arriba-der", giro: -8, tam: "pequena", extra: true }
  ]
};

const WASHI = {
  portada: [
    { sitio: "washi-arriba", giro: -8, tono: "rosa" },
    { sitio: "washi-abajo", giro: 7, tono: "amarillo" }
  ],
  marzo: [{ sitio: "washi-hueco", giro: -12, tono: "menta", extra: true }],
  abril: [{ sitio: "washi-hueco", giro: 10, tono: "rosa", extra: true }],
  junio: [
    { sitio: "washi-cine-izq", giro: -16, tono: "amarillo", extra: true },
    { sitio: "washi-cine-der", giro: 14, tono: "menta", extra: true }
  ],
  noviembre: [{ sitio: "washi-hueco-nov", giro: -9, tono: "rosa", extra: true }],
  cierre: [
    { sitio: "washi-arriba", giro: 6, tono: "menta" },
    { sitio: "washi-abajo", giro: -5, tono: "rosa" }
  ]
};

document.title = CONTENIDO.titulo;
crearFondoBomb();

cartas.push(crearPortada());
CONTENIDO.meses
  .filter((mes) => mes.fotos.length > 0)
  .forEach((mes) => cartas.push(crearMes(mes)));
cartas.push(crearCierre());

cartas.forEach((carta) => mazo.appendChild(carta));
mostrarCarta(0, "ninguna");

botonAtras.addEventListener("click", () => mover(-1));
botonSiguiente.addEventListener("click", () => {
  if (indice === cartas.length - 1) {
    if (animando) return;
    mostrarCarta(0, "atras");
    return;
  }
  mover(1);
});

document.addEventListener("keydown", (evento) => {
  if (!visor.hidden) {
    if (evento.key === "Escape") cerrarVisor();
    return;
  }
  if (evento.key === "ArrowRight") mover(1);
  if (evento.key === "ArrowLeft") mover(-1);
});

let toqueX = null;
let toqueEnPegatina = false;
mazo.addEventListener("touchstart", (evento) => {
  toqueEnPegatina = Boolean(evento.target.closest && evento.target.closest(".pegatina"));
  toqueX = evento.changedTouches[0].clientX;
}, { passive: true });
mazo.addEventListener("touchend", (evento) => {
  if (toqueX === null || toqueEnPegatina) {
    toqueX = null;
    toqueEnPegatina = false;
    return;
  }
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
  carta.querySelector(".rango").textContent = CONTENIDO.fechaInicio + " → " + CONTENIDO.fechaFin;
  ponerPegatinas(carta, "portada");
  taparPortada(carta);
  return carta;
}

function crearMes(mes) {
  const carta = document.createElement("article");
  carta.className = "tarjeta mes mes-" + mes.id + (mes.fotos.length === 0 ? " sin-fotos" : "");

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

  ponerPegatinas(carta, mes.id);
  return carta;
}

function crearCierre() {
  const carta = document.createElement("article");
  carta.className = "tarjeta cierre";
  carta.innerHTML = `
    <p class="etiqueta">primer año de novbios</p>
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
  ponerPegatinas(carta, "cierre");
  return carta;
}

function ponerPegatinas(carta, clave) {
  const capa = document.createElement("div");
  capa.className = "pegatinas";
  capa.setAttribute("aria-hidden", "true");
  (PEGATINAS[clave] || []).forEach((item) => {
    const imagen = document.createElement("img");
    imagen.className = "pegatina " + item.sitio + " " + (item.tam || "mediana") + (item.extra ? " extra" : "") + (item.ancha ? " ancha" : "");
    imagen.src = item.src;
    imagen.alt = "";
    imagen.style.setProperty("--giro", item.giro + "deg");
    activarHielo(imagen);
    capa.appendChild(imagen);
  });
  (WASHI[clave] || []).forEach((item) => {
    const cinta = document.createElement("span");
    cinta.className = "washi " + item.sitio + " " + item.tono + (item.extra ? " extra" : "");
    cinta.style.setProperty("--giro", item.giro + "deg");
    capa.appendChild(cinta);
  });
  carta.appendChild(capa);
}

function crearFondoBomb() {
  const capa = document.getElementById("fondo-bomb");
  if (!capa) return;
  FONDO.forEach((item) => {
    const imagen = document.createElement("img");
    imagen.className = "pegatina fondo-pegatina" + (item.extra ? " extra" : "") + (item.ancha ? " ancha" : "");
    imagen.src = item.src;
    imagen.alt = "";
    imagen.style.left = item.x;
    imagen.style.top = item.y;
    imagen.style.width = item.w + "px";
    imagen.style.setProperty("--giro", item.giro + "deg");
    activarHielo(imagen);
    capa.appendChild(imagen);
  });
}

function taparPortada(carta) {
  const capa = document.createElement("div");
  capa.className = "pegatinas tapa-portada";
  capa.setAttribute("aria-hidden", "true");
  const piezas = [];
  for (let i = 0; i < 72; i += 1) piezas.push(CATALOGO[(i * 5) % CATALOGO.length]);
  piezas.forEach((nombre, i) => {
    const imagen = document.createElement("img");
    const ancha = ANCHAS.has(nombre);
    imagen.className = "pegatina tapa" + (ancha ? " ancha" : "");
    imagen.src = "stickers/" + nombre;
    imagen.alt = "";
    const col = i % 8;
    const row = Math.floor(i / 8);
    imagen.style.left = (-8 + col * 13.4 + (i % 2) * 2) + "%";
    imagen.style.top = (-8 + row * 11.4 + (i % 3)) + "%";
    imagen.style.width = ancha ? "38%" : "32%";
    imagen.style.setProperty("--giro", giroDe(i + 5) + "deg");
    activarHielo(imagen);
    capa.appendChild(imagen);
  });
  carta.appendChild(capa);
}

let hieloZ = 12;
let arrastreHielo = null;

function activarHielo(imagen) {
  imagen.draggable = false;
  imagen.style.pointerEvents = "auto";
  imagen.addEventListener("pointerdown", empezarHielo);
}

function levantarPegatina(imagen) {
  if (imagen.dataset.libre === "1") return;
  const caja = imagen.getBoundingClientRect();
  imagen.dataset.libre = "1";
  imagen.classList.add("libre");
  imagen.style.position = "fixed";
  imagen.style.left = caja.left + "px";
  imagen.style.top = caja.top + "px";
  imagen.style.width = caja.width + "px";
  imagen.style.height = "auto";
  imagen.style.right = "auto";
  imagen.style.bottom = "auto";
  imagen.style.margin = "0";
  document.body.appendChild(imagen);
}

function empezarHielo(evento) {
  if (evento.button !== undefined && evento.button !== 0) return;
  evento.preventDefault();
  evento.stopPropagation();
  const imagen = evento.currentTarget;
  levantarPegatina(imagen);
  hieloZ += 1;
  imagen.style.zIndex = String(hieloZ);
  imagen.classList.add("agarrada");
  imagen.setPointerCapture(evento.pointerId);
  const caja = imagen.getBoundingClientRect();
  arrastreHielo = {
    imagen,
    id: evento.pointerId,
    ox: evento.clientX - caja.left,
    oy: evento.clientY - caja.top,
    x: caja.left,
    y: caja.top,
    vx: 0,
    vy: 0,
    t: performance.now()
  };
}

function moverHielo(evento) {
  if (!arrastreHielo || evento.pointerId !== arrastreHielo.id) return;
  const ahora = performance.now();
  const dt = Math.max(8, ahora - arrastreHielo.t);
  const nx = evento.clientX - arrastreHielo.ox;
  const ny = evento.clientY - arrastreHielo.oy;
  arrastreHielo.vx = (nx - arrastreHielo.x) / dt;
  arrastreHielo.vy = (ny - arrastreHielo.y) / dt;
  arrastreHielo.x = nx;
  arrastreHielo.y = ny;
  arrastreHielo.t = ahora;
  arrastreHielo.imagen.style.left = nx + "px";
  arrastreHielo.imagen.style.top = ny + "px";
}

function soltarHielo(evento) {
  if (!arrastreHielo || evento.pointerId !== arrastreHielo.id) return;
  const pieza = arrastreHielo;
  arrastreHielo = null;
  pieza.imagen.classList.remove("agarrada");
  deslizarHielo(pieza);
}

function deslizarHielo(pieza) {
  let vx = pieza.vx * 12;
  let vy = pieza.vy * 12;
  const rozamiento = 0.972;
  function paso() {
    if (Math.abs(vx) < 0.04 && Math.abs(vy) < 0.04) return;
    const ancho = pieza.imagen.offsetWidth;
    const alto = pieza.imagen.offsetHeight;
    let x = parseFloat(pieza.imagen.style.left) + vx;
    let y = parseFloat(pieza.imagen.style.top) + vy;
    const maxX = Math.max(0, window.innerWidth - ancho);
    const maxY = Math.max(0, window.innerHeight - alto);
    if (x < 0) { x = 0; vx *= -0.35; }
    if (y < 0) { y = 0; vy *= -0.35; }
    if (x > maxX) { x = maxX; vx *= -0.35; }
    if (y > maxY) { y = maxY; vy *= -0.35; }
    pieza.imagen.style.left = x + "px";
    pieza.imagen.style.top = y + "px";
    vx *= rozamiento;
    vy *= rozamiento;
    requestAnimationFrame(paso);
  }
  requestAnimationFrame(paso);
}

window.addEventListener("pointermove", moverHielo);
window.addEventListener("pointerup", soltarHielo);
window.addEventListener("pointercancel", soltarHielo);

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
  botonSiguiente.disabled = false;
  if (indice === 0) botonSiguiente.textContent = "Empezar";
  else if (indice === cartas.length - 1) botonSiguiente.textContent = "Volver al inicio";
  else botonSiguiente.textContent = "Siguiente";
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
