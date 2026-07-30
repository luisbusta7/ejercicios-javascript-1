let tiempo = document.getElementById("tiempo");
let iniciar = document.getElementById("iniciar");
let pausar = document.getElementById("pausar");
let reiniciar = document.getElementById("reiniciar");
let segundos = 0;
let intervalo = false;

function mostrarTiempo() {
  const horas = Math.floor(segundos / 3600);
  const minutos = Math.floor((segundos % 3600) / 60);
  const segundosRestantes = segundos % 60;

  tiempo.textContent =
    String(horas).padStart(2, "0") + ":" +
    String(minutos).padStart(2, "0") + ":" +
    String(segundosRestantes).padStart(2, "0");
}

function iniciarTemporizador() {
  if (intervalo === false) {
    intervalo = setInterval(function () {
      segundos++;
      mostrarTiempo();
    }, 1000);
  }
}

function pausarTemporizador() {
  clearInterval(intervalo);
  intervalo = false;
}

function reiniciarTemporizador() {
  pausarTemporizador();
  segundos = 0;
  mostrarTiempo();
}

iniciar.addEventListener("click", iniciarTemporizador);
pausar.addEventListener("click", pausarTemporizador);
reiniciar.addEventListener("click", reiniciarTemporizador);
