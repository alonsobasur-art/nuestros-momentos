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
  etiqueta: "primer año de novios",
  titulo: "Nuestro año de novios",
  subtitulo: "Del 2 de marzo hasta el día que te la dé",
  fechaInicio: "2 de marzo de 2026",
  intro: "El 2 de marzo me dijiste que sí. La segunda vez que me dices que sí, XD, porque la primera en el pueblo fue un poco marronero. Esta web recoge nuestro primer año de novios, mes a mes, hasta el día que te la dé. Es un regalo recopilatorio de todo lo que hemos vivido y de los momentos que tenemos inmortalizados.",
  cierreTitulo: "Para el primer año de infinitos",
  cierreApertura: "Eres una de las personas que más me ha hecho vivir este primer año.",
  cierreTexto: "Te quiero mucho, en serio. Eres muy importante para mí. Quiero formar una familia contigo, de las de verdad.\n\nA veces me cuesta decir en voz alta ciertas cosas, como que te quiero o que eres la mujer de mi vida. Ya sabes que se me da mal expresarme con esto. Pero quiero que sepas que lo tengo siempre presente, aunque no te lo suelte todo el rato.\n\nNunca jamás voy a ver ni a buscar ningún tipo de sustituta para absolutamente nada.\n\nEres la mujer de mis sueños y, si fuese posible, quiero que seas la mujer de mi vida para el resto de mis días.",

  meses: [
    {
      id: "marzo",
      corto: "Mar",
      periodo: "Marzo 2026",
      titulo: "El comienzo",
      texto: "A partir del 2 de marzo empezamos a salir formalmente. Tenemos un montón de fotos juntos: muchas haciendo el idiota y otras muy bonitas.",
      fotos: [
        { archivo: "fotos/2026-03-04-selfie.jpg", pie: "4 de marzo, sales como una diva" },
        { archivo: "fotos/2026-03-10-primer-plano.jpg", pie: "10 de marzo, cara de pato" },
        { archivo: "fotos/2026-03-13-puente.jpg", pie: "13 de marzo, los dos de chulos" },
        { archivo: "fotos/2026-03-15-escaparate.jpg", pie: "15 de marzo, yo de señor mayor y tú señalando a la niña anime" },
        { archivo: "fotos/2026-03-15-metro.jpg", pie: "15 de marzo, en el metro, modo meme" }
      ]
    },
    {
      id: "abril",
      corto: "Abr",
      periodo: "Abril 2026",
      titulo: "Abril",
      texto: "Abril fue de vernos como podíamos, a pesar de los 200 y pico kilómetros. Empecé a meterte más en mi mundo y a que vieras que Madrid tampoco era para tanto. Aquí te estaba haciendo un poco más pija: Villaverde, café y calle. Y un día te solté lo de Sempiterno, XD. Siempre venías muy ilusionada. Aunque tocara esperar o comerte horas de viaje, siempre lo pasábamos bien.",
      fotos: [
        { archivo: "fotos/2026-04-05-selfie.jpg", pie: "5 de abril, foto muy cuca" },
        { archivo: "fotos/2026-04-17-villaverde.jpg", pie: "17 de abril, Villaverde Alto, esperando con las ganas intactas" },
        { archivo: "fotos/2026-04-17-selfie.jpg", pie: "17 de abril, el esfuerzo de venir a verme" },
        { archivo: "fotos/2026-04-17-cafe.jpg", pie: "17 de abril, café y montaditos cerca del curro en Parla" },
        { archivo: "fotos/2026-04-26-calle.jpg", pie: "26 de abril, las latitas de Kuromi y Jigglypuff" }
      ]
    },
    {
      id: "mayo",
      corto: "May",
      periodo: "Mayo 2026",
      titulo: "Mayo",
      texto: "Mayo fue mi cumple y uno de los mejores meses. El viaje a Segovia estuvo muy bien, y lo del spa fue muy divertido.",
      fotos: [
        { archivo: "fotos/2026-05-02-starbucks.jpg", pie: "2 de mayo, Starbucks. Tú nunca habrías estado aquí, pero te hice un poco pija" },
        { archivo: "fotos/2026-05-30-acueducto.jpg", pie: "30 de mayo, el acueducto. Salimos muy monos, parecemos de 40 años" },
        { archivo: "fotos/2026-05-30-catedral.jpg", pie: "30 de mayo, la catedral" },
        { archivo: "fotos/2026-05-30-plaza.jpg", pie: "30 de mayo, la plaza, foto de padres de vacaciones" }
      ]
    },
    {
      id: "junio",
      corto: "Jun",
      periodo: "Junio 2026",
      titulo: "Cine",
      texto: "No sé por qué aquí solo tengo una foto, pero creo que estábamos viendo una peli. Este año nos habría rentado muchísimo pillar la tarjeta de Cinesa, porque habremos visto unas 8 o 10 películas. En todas me lo he pasado genial. No es solo ver una peli: es ir contigo, riéndonos, haciendo el idiota y siendo los más graciosos. Eso, siendo novios, se valora un montón.",
      fotos: [
        { archivo: "fotos/2026-06-23-cine.jpg", pie: "23 de junio, en el cine. Creo que estábamos viendo una peli" }
      ]
    },
    {
      id: "agosto",
      corto: "Ago",
      periodo: "Agosto 2026",
      titulo: "Agosto",
      texto: "Aquí he añadido una foto.",
      fotos: [
        { archivo: "fotos/2026-08-11-espejo.jpg", pie: "Sé que no es de aquí. No sabía la fecha, no la encuentro. Foto muy importante para nosotros, XD" },
        { archivo: "fotos/2026-08-23-pasaje.jpg", pie: "23 de agosto, foto muy guay: fuimos a visitar tu tierra odiada, Valladolid" },
        { archivo: "fotos/2026-08-30-compras.jpg", pie: "30 de agosto, empezamos a comprar cosas para nuestra \"proto casa\", que vivo con mi madre y demás" }
      ]
    },
    {
      id: "noviembre",
      corto: "Nov",
      periodo: "Noviembre 2026",
      titulo: "Noviembre",
      texto: "Hay 7 fotos. Sales muy bien con la hamburguesa y las flores que por fin te regalé, las que tanto querías. Es la segunda tanda: la primera la perdimos o se la dimos a una amiga. El 19 estabas supermona. El 21 fuimos a las tiendas frikis de Madrid centro, no tenía ni idea de que hubiera sitios tan guapos, y luego sushi con humo. El 22 me ha salido de ahí subir la de rockeros.",
      fotos: [
        { archivo: "fotos/2026-11-10-flores.jpg", pie: "Hamburguesa y las flores que tanto querías" },
        { archivo: "fotos/2026-11-19-cena.jpg", pie: "19 de noviembre, la cena. Estabas supermona" },
        { archivo: "fotos/2026-11-19-ascensor.jpg", pie: "19 de noviembre, el ascensor. Estabas superguapa" },
        { archivo: "fotos/2026-11-21-noche.jpg", pie: "21 de noviembre, tiendas frikis en Madrid centro" },
        { archivo: "fotos/2026-11-21-sofa.jpg", pie: "21 de noviembre, el mismo día, en el sushi" },
        { archivo: "fotos/2026-11-21-sashimi.jpg", pie: "21 de noviembre, sushi con humo y todo" },
        { archivo: "fotos/2026-11-22-rockeros.jpg", pie: "22 de noviembre, los dos en plan rockeros" }
      ]
    },
    {
      id: "diciembre",
      corto: "Dic",
      periodo: "Diciembre 2026",
      titulo: "Diciembre",
      texto: "El 17 de diciembre, tú, el perro y yo escojonándonos de risa. Y un selfie que no sé ni de qué coche es, pero es la única foto que tengo y la quería subir igual.",
      fotos: [
        { archivo: "fotos/2026-12-17-casa-risa.jpg", pie: "17 de diciembre, tú, el perro y yo escojonándonos de risa" },
        { archivo: "fotos/2026-12-17-casa-selfie.jpg", pie: "17 de diciembre, selfie en un coche que no sé qué es. La única que tengo, y la subo igual" }
      ]
    }
  ]
};
