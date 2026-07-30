let busqueda = document.getElementById("busqueda");
let elementos = document.querySelectorAll("#lista li");

busqueda.addEventListener("input", () => {
  let palabraBuscada = busqueda.value.toLowerCase().trim();

  for (let elemento of elementos) {
    let nombreElemento = elemento.textContent.toLowerCase();

    if (nombreElemento.includes(palabraBuscada)) {
      elemento.style.display = "list-item";
    } else {
      elemento.style.display = "none";
    }
  }
});


