const texto = document.getElementById("texto");
const palabras = document.getElementById("palabras");
const caracteres = document.getElementById("caracteres");

function contarTexto() {
  const contenido = texto.value;
  const contenidoSinEspacios = contenido.replace(/\s/g, "");
  let cantidadPalabras = 0;

  if (contenido.trim() !== "") {
    cantidadPalabras = contenido.trim().split(/\s+/).length;
  }

  palabras.textContent = `Palabras: ${cantidadPalabras}`;
  caracteres.textContent = `Caracteres: ${contenidoSinEspacios.length}`;
}

texto.addEventListener("input", contarTexto);
