let numero1 = document.getElementById("numero1");
let numero2 = document.getElementById("numero2");
let resultado = document.getElementById("resultado");
let botones = document.querySelectorAll("#sumar, #restar, #multiplicar, #dividir");

function calcular(operacion) {
  if (numero1.value === "" || numero2.value === "") {
    resultado.textContent = "Error: completa los dos campos.";
    return;
  }

  let primero = Number(numero1.value);
  let segundo = Number(numero2.value);
  let total = 0;

  switch (operacion) {
    case "sumar":
      total = primero + segundo;
      break;

    case "restar":
      total = primero - segundo;
      break;

    case "multiplicar":
      total = primero * segundo;
      break;

    case "dividir":
      if (segundo === 0) {
        resultado.textContent = "Error: no se puede dividir entre cero.";
        return;
      }

      total = primero / segundo;
      break;
  }

  resultado.textContent = `Resultado: ${total}`;
}

for (let boton of botones) {
  boton.addEventListener("click", function () {
    calcular(boton.id);
  });
}
