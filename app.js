const etiqueta = document.getElementById("etiqueta");
const titulo = document.getElementById("titulo");
const subtitulo = document.getElementById("subtitulo");
const intro = document.getElementById("intro");
const lineaAno = document.getElementById("linea-ano");
const lista = document.getElementById("tarjetas");
const cierreTitulo = document.getElementById("cierre-titulo");
const cierreTexto = document.getElementById("cierre-texto");
const visor = document.getElementById("visor");
const visorFoto = document.getElementById("visor-foto");
const visorPie = document.getElementById("visor-pie");
const visorCerrar = document.querySelector(".visor-cerrar");

document.title = CONTENIDO.titulo;
etiqueta.textContent = CONTENIDO.etiqueta;
titulo.textContent = CONTENIDO.titulo;
subtitulo.textContent = CONTENIDO.subtitulo;
intro.textContent = CONTENIDO.intro;
cierreTitulo.textContent = CONTENIDO.cierreTitulo;
cierreTexto.textContent = CONTENIDO.cierreTexto;

CONTENIDO.meses.forEach((mes) => {
  const enlace = document.createElement("a");
  enlace.href = "#" + mes.id;
  enlace.textContent = mes.corto;
  if (mes.fotos.length > 0) enlace.classList.add("con-fotos");
  lineaAno.appendChild(enlace);

  const articulo = document.createElement("article");
  articulo.className = "tarjeta" + (mes.fotos.length === 0 ? " sin-fotos" : "");
  articulo.id = mes.id;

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
  articulo.appendChild(bloqueTexto);

  if (mes.fotos.length > 0) {
    const galeria = document.createElement("div");
    const cantidad = mes.fotos.length;
    galeria.className = "fotos " + (cantidad === 1 ? "una" : cantidad === 2 ? "dos" : "varias");

    mes.fotos.forEach((foto) => {
      const figura = document.createElement("figure");
      figura.className = "foto";

      const imagen = document.createElement("img");
      imagen.src = foto.archivo;
      imagen.alt = foto.pie || mes.titulo;
      imagen.loading = "lazy";

      const pie = document.createElement("figcaption");
      pie.textContent = foto.pie || "";

      figura.append(imagen, pie);
      figura.addEventListener("click", () => abrirVisor(foto.archivo, foto.pie || mes.titulo));
      galeria.appendChild(figura);
    });

    articulo.appendChild(galeria);
  }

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
