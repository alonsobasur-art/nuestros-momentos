/*
  ============================================================
  ESTE ES EL ÚNICO ARCHIVO QUE TIENES QUE TOCAR PARA CAMBIAR TEXTOS
  ============================================================

  Cómo editar:
  1. Ábrelo con el Bloc de notas.
  2. Cambia solo lo que está entre comillas "así".
  3. No borres las comas, las llaves { } ni los corchetes [ ].
  4. Guarda el archivo y recarga la página en el navegador.

  Los meses sin fotos no se muestran.
*/

const CONTENIDO = {
  etiqueta: "Nuestro año",
  titulo: "El primer año de infinitos",
  subtitulo: "Desde el 2 de marzo, y todo lo que queda por delante",
  fechaInicio: "2 de marzo de 2026",
  intro: "El 2 de marzo me dijiste que sí. Esta web recoge nuestro primer año juntos, mes a mes, hasta el día en que te la dé.",
  cierreTitulo: "El primer año de infinitos",
  cierreTexto: "Eres la persona que más me equilibra. Quiero seguir a tu lado y construir una familia de dos. Esto es solo el primer año.",

  meses: [
    {
      id: "marzo",
      corto: "Mar",
      periodo: "Marzo 2026",
      titulo: "El comienzo",
      texto: "El 2 de marzo quedó como nuestra fecha. Me pasé días aprendiendo para pedírtelo bien, y esa tarde empezamos a salir. Luego vinieron los primeros días, el bus a Madrid y las ganas de vernos.",
      fotos: [
        { archivo: "fotos/2026-03-04-selfie.jpg", pie: "4 de marzo" },
        { archivo: "fotos/2026-03-10-primer-plano.jpg", pie: "10 de marzo" },
        { archivo: "fotos/2026-03-13-puente.jpg", pie: "13 de marzo" },
        { archivo: "fotos/2026-03-15-escaparate.jpg", pie: "15 de marzo, el escaparate" },
        { archivo: "fotos/2026-03-15-metro.jpg", pie: "15 de marzo, en el metro" }
      ]
    },
    {
      id: "abril",
      corto: "Abr",
      periodo: "Abril 2026",
      titulo: "Abril",
      texto: "Abril fue de vernos como podíamos: selfies, Villaverde, café y calle. Un día te escribí que quería que fueras mi Sempiterno.",
      fotos: [
        { archivo: "fotos/2026-04-05-selfie.jpg", pie: "5 de abril" },
        { archivo: "fotos/2026-04-17-villaverde.jpg", pie: "17 de abril, Villaverde Alto" },
        { archivo: "fotos/2026-04-17-selfie.jpg", pie: "17 de abril" },
        { archivo: "fotos/2026-04-17-cafe.jpg", pie: "17 de abril, en el café" },
        { archivo: "fotos/2026-04-26-calle.jpg", pie: "26 de abril" }
      ]
    },
    {
      id: "mayo",
      corto: "May",
      periodo: "Mayo 2026",
      titulo: "Mayo",
      texto: "El 2 de mayo cumplimos dos meses. Luego llegó Segovia: el acueducto, la catedral y la plaza.",
      fotos: [
        { archivo: "fotos/2026-05-02-starbucks.jpg", pie: "2 de mayo" },
        { archivo: "fotos/2026-05-30-acueducto.jpg", pie: "30 de mayo, el acueducto" },
        { archivo: "fotos/2026-05-30-catedral.jpg", pie: "30 de mayo, la catedral" },
        { archivo: "fotos/2026-05-30-plaza.jpg", pie: "30 de mayo, en la plaza" }
      ]
    },
    {
      id: "junio",
      corto: "Jun",
      periodo: "Junio 2026",
      titulo: "Junio",
      texto: "Una foto en el cine, de esas que se quedan.",
      fotos: [
        { archivo: "fotos/2026-06-23-cine.jpg", pie: "23 de junio, en el cine" }
      ]
    },
    {
      id: "agosto",
      corto: "Ago",
      periodo: "Agosto 2026",
      titulo: "Agosto",
      texto: "Agosto fue de casa, de espejo, de pasaje y de compras. Días normales que también cuentan.",
      fotos: [
        { archivo: "fotos/2026-08-11-espejo.jpg", pie: "11 de agosto" },
        { archivo: "fotos/2026-08-23-pasaje.jpg", pie: "23 de agosto" },
        { archivo: "fotos/2026-08-30-compras.jpg", pie: "30 de agosto" }
      ]
    },
    {
      id: "noviembre",
      corto: "Nov",
      periodo: "Noviembre 2026",
      titulo: "Noviembre",
      texto: "Flores, cena, ascensor, sushi y un día de rockeros. Noviembre se llenó de planes pequeños.",
      fotos: [
        { archivo: "fotos/2026-11-10-flores.jpg", pie: "10 de noviembre" },
        { archivo: "fotos/2026-11-19-cena.jpg", pie: "19 de noviembre, la cena" },
        { archivo: "fotos/2026-11-19-ascensor.jpg", pie: "19 de noviembre, el ascensor" },
        { archivo: "fotos/2026-11-21-noche.jpg", pie: "21 de noviembre, por la calle" },
        { archivo: "fotos/2026-11-21-sofa.jpg", pie: "21 de noviembre" },
        { archivo: "fotos/2026-11-21-sashimi.jpg", pie: "21 de noviembre, la cena" },
        { archivo: "fotos/2026-11-22-rockeros.jpg", pie: "22 de noviembre, versión rockeros" }
      ]
    },
    {
      id: "diciembre",
      corto: "Dic",
      periodo: "Diciembre 2026",
      titulo: "Diciembre, hasta final de año",
      texto: "El 17 de diciembre, sofá, risas y quedarnos cerca. Hasta aquí llega este primer año.",
      fotos: [
        { archivo: "fotos/2026-12-17-casa-risa.jpg", pie: "17 de diciembre, risas en el sofá" },
        { archivo: "fotos/2026-12-17-casa-selfie.jpg", pie: "17 de diciembre, un selfie de cerca" }
      ]
    }
  ]
};
