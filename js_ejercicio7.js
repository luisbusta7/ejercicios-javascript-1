let longitud = document.getElementById("longitud");
let generar = document.getElementById("generar");
let resultado = document.getElementById("resultado");

let letras = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
let numeros = "0123456789";
let especiales = "!@#$%&*?";
let caracteres = letras + numeros + especiales;

function caracterAleatorio(grupo) {
  const posicion = Math.floor(Math.random() * grupo.length);
  return grupo[posicion];
}

function generarContrasena() {
  const cantidad = Number(longitud.value);

  if (longitud.value === "" || cantidad < 4) {
    resultado.textContent = "Error: la longitud debe ser mayor o igual a 4.";
    return;
  }

  const contraseña = [
    caracterAleatorio(letras), caracterAleatorio(numeros), caracterAleatorio(especiales)
  ];

  for (let i = contraseña.length; i < cantidad; i++) {
    contraseña.push(caracterAleatorio(caracteres));
  }

  contraseña.sort(() => Math.random() - 0.5);

  resultado.textContent = `Contraseña: ${contraseña.join("")}`;
}

generar.addEventListener("click", generarContrasena);
