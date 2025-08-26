// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  { text: "EL LA ESTANA ESPERANDO CON UNA FLOR AMARILLA", time: 17.5 },
  { text: "ELLA LO ESTABA SOÑANDO CON UNA LUZ EN SU PUPILA", time: 24 },
  { text: "Y EL BRILLO DEL SOL ILUMINABA LA ESQUINA", time: 32 },
  { text: "LO SENTIA TAN CERCANO LO SENTIA DESDE NIÑA", time: 39 },
  { text: "ELLA SABIA QUE EL SABIA QUE ALGUN DIA PASARIA", time: 46 },
  { text: "QUE VENDRIA A BUSCARLA CON SUS FLORES AMARILLAS", time: 51 },
  { text: "NO TE APURES,NO TE DETENGAS EL INSTANTE DEL ENCUENTRO", time: 59 },
  { text: "ESTA DICHO QUE ES UN HECHO NO NO LA PIERDAS,NO HAY DERECHO", time: 60 },
  { text: "NO TE OLVIDES QUE LA VIDA CASI NUNCA ESTA DORMIDA ", time: 67 },
  { text: "ESE BAR TAN DESIERTO NOS ESPERABA EL ENCUENTRO", time: 93 },
  { text: "ELLA LLEGO EN LIMUSINA AMARILLA,POR SUPUESTO", time: 101 },
  { Text: "EL SE ACERCO DERREPENTE,LA MIRO TAN DE FRENTE", time: 111 },
];

// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 6
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 0.1; // Duración del efecto de aparición en segundos
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);

//funcion titulo
// Función para ocultar el título después de 26 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 115 segundos (115,000 milisegundos)
setTimeout(ocultarTitulo, 115000);