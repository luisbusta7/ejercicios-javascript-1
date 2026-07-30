let boton = document.getElementById("boton");
let contador = document.getElementById("contador");

let clics = 0;

// Funcion que se ejecuta cada vez que se hace clic en el botón.
function contarClics() {
  clics++;
  contador.textContent = `Clicks: ${clics}`;
}

boton.addEventListener("click", contarClics);
