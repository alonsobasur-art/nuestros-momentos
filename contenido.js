/*
  ============================================================
  ESTE ES EL ÚNICO ARCHIVO QUE TIENES QUE TOCAR PARA CAMBIAR TEXTOS
  ============================================================

  Cómo editar:
  1. Ábrelo con el Bloc de notas.
  2. Cambia solo lo que está entre comillas "así".
  3. No borres las comas, las llaves { } ni los corchetes [ ].
  4. Guarda el archivo y recarga la página en el navegador.

  Si un mes todavía no tiene fotos, deja fotos: [] 
  y escribe el recuerdo en el texto.
*/

const CONTENIDO = {
  etiqueta: "Nuestro año",
  titulo: "De marzo a final de año",
  subtitulo: "Lo que hemos hecho desde que empezamos a salir",
  fechaInicio: "2 de marzo de 2026",
  intro: "Empezamos a salir el 2 de marzo. Esta web recoge nuestro año juntos, mes a mes, hasta el día en que te la dé, a finales de año.",
  cierreTitulo: "Hasta aquí, este año",
  cierreTexto: "Escribe aquí unas palabras para cerrar el año y para el día en que se lo des.",

  meses: [
    {
      id: "marzo",
      corto: "Mar",
      periodo: "Marzo 2026",
      titulo: "El comienzo",
      texto: "Empezamos a salir el 2 de marzo. Escribe aquí lo que recuerdas de este primer mes.",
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
      texto: "Escribe aquí lo que hicisteis en abril.",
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
      texto: "Escribe aquí lo que hicisteis en mayo.",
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
      texto: "Escribe aquí lo que hicisteis en junio.",
      fotos: [
        { archivo: "fotos/2026-06-23-cine.jpg", pie: "23 de junio, en el cine" }
      ]
    },
    {
      id: "julio",
      corto: "Jul",
      periodo: "Julio 2026",
      titulo: "Julio",
      texto: "Escribe aquí lo que hicisteis en julio.",
      fotos: []
    },
    {
      id: "agosto",
      corto: "Ago",
      periodo: "Agosto 2026",
      titulo: "Agosto",
      texto: "Escribe aquí lo que recuerdas de agosto.",
      fotos: [
        { archivo: "fotos/2026-08-11-espejo.jpg", pie: "11 de agosto" },
        { archivo: "fotos/2026-08-23-pasaje.jpg", pie: "23 de agosto" },
        { archivo: "fotos/2026-08-30-compras.jpg", pie: "30 de agosto" }
      ]
    },
    {
      id: "septiembre",
      corto: "Sep",
      periodo: "Septiembre 2026",
      titulo: "Septiembre",
      texto: "Escribe aquí lo que hicisteis en septiembre.",
      fotos: []
    },
    {
      id: "octubre",
      corto: "Oct",
      periodo: "Octubre 2026",
      titulo: "Octubre",
      texto: "Escribe aquí lo que hicisteis en octubre.",
      fotos: []
    },
    {
      id: "noviembre",
      corto: "Nov",
      periodo: "Noviembre 2026",
      titulo: "Noviembre",
      texto: "Escribe aquí lo que hicisteis en noviembre.",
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
      texto: "Escribe aquí lo de diciembre y lo que quieras decirle al cerrar el año. Las fotos son del 17 de diciembre.",
      fotos: [
        { archivo: "fotos/2026-12-17-casa-risa.jpg", pie: "17 de diciembre, risas en el sofá" },
        { archivo: "fotos/2026-12-17-casa-selfie.jpg", pie: "17 de diciembre, un selfie de cerca" }
      ]
    }
  ]
};
