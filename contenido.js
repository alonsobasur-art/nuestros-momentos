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
  intro: "Empezamos a salir a principios de marzo. Esta web recoge nuestro año juntos, mes a mes, hasta el día en que te la dé, a finales de año.",
  cierreTitulo: "Hasta aquí, este año",
  cierreTexto: "Escribe aquí unas palabras para cerrar el año y para el día en que se lo des.",

  meses: [
    {
      id: "marzo",
      corto: "Mar",
      periodo: "Marzo 2026",
      titulo: "El comienzo",
      texto: "Escribe aquí cómo empezó todo. A principios de marzo empezasteis a salir. La foto es del 15 de marzo.",
      fotos: [
        {
          archivo: "fotos/2026-03-15-escaparate.jpg",
          pie: "15 de marzo"
        }
      ]
    },
    {
      id: "abril",
      corto: "Abr",
      periodo: "Abril 2026",
      titulo: "Abril",
      texto: "Escribe aquí lo que hicisteis en abril. Si más adelante tienes fotos de este mes, se pueden añadir.",
      fotos: []
    },
    {
      id: "mayo",
      corto: "May",
      periodo: "Mayo 2026",
      titulo: "Mayo",
      texto: "Escribe aquí lo que hicisteis en mayo.",
      fotos: []
    },
    {
      id: "junio",
      corto: "Jun",
      periodo: "Junio 2026",
      titulo: "Junio",
      texto: "Escribe aquí lo que hicisteis en junio.",
      fotos: []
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
      texto: "Escribe aquí lo que recuerdas de agosto. La foto es del 23 de agosto.",
      fotos: [
        {
          archivo: "fotos/2026-08-23-pasaje.jpg",
          pie: "23 de agosto"
        }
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
      texto: "Escribe aquí lo que hicisteis en noviembre. Hay fotos del 19, del 21 y del 22.",
      fotos: [
        {
          archivo: "fotos/2026-11-19-cena.jpg",
          pie: "19 de noviembre, la cena"
        },
        {
          archivo: "fotos/2026-11-19-ascensor.jpg",
          pie: "19 de noviembre, el ascensor"
        },
        {
          archivo: "fotos/2026-11-21-noche.jpg",
          pie: "21 de noviembre, por la calle"
        },
        {
          archivo: "fotos/2026-11-21-sashimi.jpg",
          pie: "21 de noviembre, la cena"
        },
        {
          archivo: "fotos/2026-11-22-rockeros.jpg",
          pie: "22 de noviembre, versión rockeros"
        }
      ]
    },
    {
      id: "diciembre",
      corto: "Dic",
      periodo: "Diciembre 2026",
      titulo: "Diciembre, hasta final de año",
      texto: "Escribe aquí lo de diciembre y lo que quieras decirle al cerrar el año. Las fotos son del 17 de diciembre.",
      fotos: [
        {
          archivo: "fotos/2026-12-17-casa-risa.jpg",
          pie: "17 de diciembre, risas en el sofá"
        },
        {
          archivo: "fotos/2026-12-17-casa-selfie.jpg",
          pie: "17 de diciembre, un selfie de cerca"
        }
      ]
    }
  ]
};
