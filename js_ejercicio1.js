let boton = document.getElementById("boton");

// Funcion que genera un color RGB aleatorio
function generarColor() {

  for (let  i = 0; i < 3; i++) {
    let red = Math.floor(Math.random() * 256);
    let green = Math.floor(Math.random() * 256);
    let blue = Math.floor(Math.random() * 256);
    let color = `rgb(${red}, ${green}, ${blue})`;

    return color;    
  }
}

// Función que cambiará el color de fondo de la página.
function cambiarColor() {
  document.body.style.backgroundColor = generarColor();
}

boton.addEventListener("click", cambiarColor);
