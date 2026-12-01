//aqui va lo que sale cada dia
//tipos: "mensaje", "foto", "cancion", "cupon", "frase", "lista", "raspa", "voz", "globos", "puzzle", "pregunta", "carta", "galleta", "quiz", "ruleta", "nieve", "arbol", "carrusel", "candado", "adivina", "planes", "contador", "chat"
//fotos: van en la carpeta fotos, ej imagen: "fotos/dia1.jpg" (ojo con mayusculas)
//audios: van en la carpeta musica, ej audio: "musica/cancion.m4a"
//los dias que no esten aqui muestran "tu sorpresa viene en camino"

const dias = {
  1:  { tipo: "foto", titulo: "Nosotros", imagen: "fotos/FotosDos.jpeg" },
  2:  { tipo: "foto", titulo: "", imagen: "fotos/CumpleVida.jpeg", efecto: "escribir", texto: "Hoy es el cumpleaños del amor de tu vida (¿qué me vas a regalar?)" },
  3:  {
    tipo: "quiz",
    titulo: "¿Cuánto recuerdas de nosotros?",
    //correcta: 0 = primera opcion, 1 = segunda, 2 = tercera
    preguntas: [
      { pregunta: "¿Dónde fue nuestro compromiso?", opciones: ["El Maute", "Rusiomoro", "Bejuma"], correcta: 1 },
      { pregunta: "¿Cuál fue la fecha de nuestro matrimonio eclesiástico?", opciones: ["07/01/2006", "15/01/2006", "20/01/2006"], correcta: 1 },
      { pregunta: "¿Cómo se llama el glaciar que visitamos en nuestra luna de miel?", opciones: ["El Perito Moreno", "El Valle del Hielo", "Perito Salvador"], correcta: 0 }
    ]
  },
  4:  { tipo: "cupon", titulo: "", vale: "Un beso, un abrazo y un mordisco en el pescuezo", texto: "Canjeable cuando tú quieras 😘" },
  5:  { tipo: "frase", titulo: "", frase: "Un hombre enamorado es capaz de cualquier locura, pero sobre todo de la más hermosa: envejecer a tu lado.", autor: "Gabriel García Márquez", texto: "Por todos los años que tenemos juntos y por los que nos faltan hasta envejecer, pero siempre el uno con el otro." },
  6:  { tipo: "foto", titulo: "", imagen: "fotos/FotoSopa.jpg", texto: "Hoy domingo, te regalo una sopa de las que te encantan mi mor" },
  7:  { tipo: "globos", titulo: "", palabras: ["Te", "amo", "hasta", "el", "infinito", "y", "más", "allá"] },
  8:  { tipo: "puzzle", titulo: "Arma nuestra familia", imagen: "fotos/FotoFamilia.jpeg", texto: "Me encanta la familia que hemos formado juntos" },
  9:  { tipo: "vieja", titulo: "El juego de la vieja para mi viejita", victoria: "¡Ganaste, mi viejita! 🏆" },
  10: { tipo: "destacado", titulo: "", frase: "Tú eres mi fuerza" },
  11: {
    tipo: "contador",
    titulo: "Casados y amándonos",
    completo: true,
    //fecha de inicio: 7 de enero de 2006 (formato año-mes-dia)
    desde: "2006-01-07T00:00:00",
    desdeTexto: "7 de enero de 2006",
    texto: "Cada segundo a tu lado ha valido la pena"
  },
  12: { tipo: "raspa", titulo: "", imagen: "fotos/NuestrosHijos.jpeg", texto: "Ellos son los mejores hijos que la vida nos regaló" },
  13: {
    tipo: "chat",
    titulo: "",
    nombre: "Nerio",
    avatar: "❤️",
    cierre: "Nerio te dejó todo su amor",
    //de: "n" = Nerio, "h" = Helen (ella toca para enviarlo), "s" = aviso gris
    mensajes: [
      { de: "s", texto: "Hoy · 13 de diciembre" },
      { de: "n", texto: "Hola, mi mor ❤️" },
      { de: "h", texto: "Hola, mi amor 😊" },
      { de: "n", texto: "¿Sabes qué estaba pensando?" },
      { de: "h", texto: "¿Qué cosa?" },
      { de: "n", texto: "Que han pasado más de 20 años desde que empezamos y todavía me emociono cuando te veo llegar" },
      { de: "h", texto: "Ay, Nerio 🥹" },
      { de: "n", texto: "Gracias por cada día, por cada abrazo y por cada risa" },
      { de: "n", texto: "Contigo la vida es mucho más bonita" },
      { de: "h", texto: "Contigo también, mi mor" },
      { de: "n", texto: "Tú eres mi fuerza, mi compañera y mi mejor amiga" },
      { de: "n", texto: "Y la mejor mamá que nuestros hijos pudieron tener" },
      { de: "h", texto: "Me vas a hacer llorar 🥺" },
      { de: "n", texto: "Jajaja es la verdad" },
      { de: "n", texto: "Te amo hoy más que ayer, y mañana más que hoy" },
      { de: "h", texto: "Yo también te amo muchísimo ❤️" },
      { de: "n", texto: "Ya falta poco para Navidad y quiero pasarla contigo, como siempre" },
      { de: "h", texto: "Siempre juntos" },
      { de: "n", texto: "Siempre, mi mor. Te amo, Helen" },
      { de: "h", texto: "Te amo, Nerio 😘" },
      { de: "s", texto: "Nerio te dejó un mensaje con todo su amor" }
    ]
  },
  14: {
    tipo: "ruleta",
    titulo: "Ruleta de premios",
    opciones: [
      "Un día con el control de la TV",
      "Un día sin lavar platos",
      "Una sesión de masajes hecha por mí",
      "Desayuno en la cama",
      "Una cena romántica",
      "Un abrazo de 5 minutos",
      "Película a tu elección",
      "Un postre a tu gusto"
    ],
    //premio: el numero de la opcion donde siempre cae (empieza en 0)
    premio: 1,
    texto: "¡Qué suerte la tuya! 😏 Cóbramelo cuando quieras."
  },
  15: { tipo: "galleta", titulo: "Galleta de nuestra fortuna", fortuna: "Este 2027 vas a recibir muchos besos de alguien que te ama (es decir, yo) 😘", numeros: "07 · 01 · 06" },
  16: {
    tipo: "candado",
    titulo: "Abre el candado",
    clave: "1501",
    pista: "(pista: el día que nos casamos por la iglesia)",
    vale: "Un café para los dos en Café Europa ☕",
    texto: "Válido para cuando tú quieras"
  },
  17: {
    tipo: "voz",
    titulo: "¿Te acuerdas de nuestro momento más bonito?",
    //el audio se convirtio de .ogg a .wav para que suene en android, iphone y compu
    audio: "musica/MomentoFeliz.wav",
    auto: true,
    pregunta: true,
    respuesta: "Yo también, mi mor. Lo llevo siempre conmigo ❤️"
  },
  18: { tipo: "arbol", titulo: "Decora el arbolito", palabras: ["Mi", "mejor", "regalo", "eres", "tú", "te amo ❤️"] },
  19: {
    tipo: "planes",
    titulo: "Planes para el 2027",
    planes: [
      { icono: "✈️", texto: "Viajar a Europa" },
      { icono: "🍽️", texto: "Comer sabroso" },
      { icono: "🚶‍♀️", texto: "Salir a pasear" },
      { icono: "🏖️", texto: "Ir a la playa" }
    ]
  },
  20: {
    tipo: "lista",
    titulo: "20 días, 20 cosas que me encantan de ti",
    items: [
      "Tu amor",
      "Tu solidaridad",
      "Tu ternura",
      "Tu constancia",
      "Tu empatía",
      "Tus ronquidos",
      "Tu orgullo",
      "Tu sopa",
      "Tus caraotas",
      "Tu sonrisa",
      "Tu forma de bailar",
      "Tu ubicación en la ciudad (jajaja)",
      "Tu cabello",
      "Tu sentido del humor",
      "Tu número de teléfono",
      "Tu paciencia",
      "Tus novelas",
      "Tu profesión",
      "Tus estudios",
      "Lo que tú digas, mi amor"
    ]
  },
  21: {
    tipo: "frase",
    titulo: "",
    frase: "El amor verdadero no se trata de encontrar a alguien perfecto, sino de amar de forma imperfecta a alguien que te hace sentir completo.",
    autor: "Sam Keen",
    texto: "Esta frase me recuerda lo bonito que es amar cuando es con la persona correcta al lado, y tú, mi mor, eres mi persona correcta. Te amo hasta el infinito y más allá."
  },
  22: { tipo: "cancion", titulo: "", cancion: "Locos de amor", artista: "", audio: "musica/LocosDeAmor.m4a", texto: "Esta canción me recuerda lo enamorado que estoy de ti todos los días" },
  23: { tipo: "pregunta", titulo: "", pregunta: "¿Soy el amor de tu vida?", corazon: true, resumen: "Soy el amor de tu vida", texto: "Lo sabía 😘 Tú también eres el amor de mi vida" },
  24: {
    tipo: "carta",
    titulo: "",
    sello: "N&H",
    lluvia: ["🎄", "⭐", "❤️", "🕯️", "✨", "🎁"],
    parrafos: [
      "Hoy deseo que pasemos una feliz Navidad en compañía de nuestra gran familia, y que todos nuestros sueños se hagan realidad.",
      "Que el Niño Jesús nos ilumine el camino.",
      "Feliz Navidad, mi mor."
    ],
    firma: "Nerio Rauseo"
  },
  25: {
    tipo: "regalo",
    titulo: "Tu regalo de Navidad",
    encabezado: "BOLETO DORADO",
    vale: "Una cena sabrosa para los dos, hecha por mí, de lo que tú me pidas: lo más rico que te provoque, mi mor",
    firma: "N & H",
    texto: "¡Feliz Navidad, mi mor! Te amo ❤️"
  }
};
