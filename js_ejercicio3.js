let texto = document.getElementById("texto");
let agregar = document.getElementById("agregar");
let lista = document.getElementById("lista");

// Declara la función que se encargará de crear un elemento nuevo.
function agregarElemento() {
  if (texto.value.trim() === "") {
    return;
  }

  let newLi = document.createElement("li");
  let botonEliminar = document.createElement("button");
  newLi.textContent = texto.value;
  botonEliminar.textContent = "Eliminar";

  botonEliminar.addEventListener("click", function () {
    newLi.remove();
  });

  newLi.appendChild(botonEliminar);
  lista.appendChild(newLi);
  texto.value = "";
}

agregar.addEventListener("click", agregarElemento);
