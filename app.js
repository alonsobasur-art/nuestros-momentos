const titulo = document.getElementById("titulo");
const subtitulo = document.getElementById("subtitulo");
const intro = document.getElementById("intro");
const lista = document.getElementById("tarjetas");
const visor = document.getElementById("visor");
const visorFoto = document.getElementById("visor-foto");
const visorPie = document.getElementById("visor-pie");
const visorCerrar = document.querySelector(".visor-cerrar");

document.title = CONTENIDO.titulo;
titulo.textContent = CONTENIDO.titulo;
subtitulo.textContent = CONTENIDO.subtitulo;
intro.textContent = CONTENIDO.intro;

CONTENIDO.tarjetas.forEach((tarjeta) => {
  const articulo = document.createElement("article");
  articulo.className = "tarjeta";

  const bloqueTexto = document.createElement("div");
  bloqueTexto.className = "tarjeta-texto";
  bloqueTexto.innerHTML = `
    <p class="periodo"></p>
    <h2></h2>
    <p class="texto"></p>
  `;
  bloqueTexto.querySelector(".periodo").textContent = tarjeta.periodo;
  bloqueTexto.querySelector("h2").textContent = tarjeta.titulo;
  bloqueTexto.querySelector(".texto").textContent = tarjeta.texto;

  const galeria = document.createElement("div");
  const cantidad = tarjeta.fotos.length;
  galeria.className = "fotos " + (cantidad === 1 ? "una" : cantidad === 2 ? "dos" : "tres");

  tarjeta.fotos.forEach((foto) => {
    const figura = document.createElement("figure");
    figura.className = "foto";

    const imagen = document.createElement("img");
    imagen.src = foto.archivo;
    imagen.alt = foto.pie || tarjeta.titulo;
    imagen.loading = "lazy";

    const pie = document.createElement("figcaption");
    pie.textContent = foto.pie || "";

    figura.append(imagen, pie);
    figura.addEventListener("click", () => abrirVisor(foto.archivo, foto.pie || tarjeta.titulo));
    galeria.appendChild(figura);
  });

  articulo.append(bloqueTexto, galeria);
  lista.appendChild(articulo);
});

function abrirVisor(src, pie) {
  visorFoto.src = src;
  visorFoto.alt = pie;
  visorPie.textContent = pie;
  visor.hidden = false;
}

function cerrarVisor() {
  visor.hidden = true;
  visorFoto.src = "";
}

visorCerrar.addEventListener("click", cerrarVisor);
visor.addEventListener("click", (evento) => {
  if (evento.target === visor) cerrarVisor();
});
document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape") cerrarVisor();
});
