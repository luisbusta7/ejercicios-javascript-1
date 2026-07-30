const texto = document.getElementById("texto");
const agregar = document.getElementById("agregar");
const lista = document.getElementById("lista");
const limpiar = document.getElementById("limpiar");

let tareas = JSON.parse(localStorage.getItem("tareas")) || [];

function guardarTareas() {
  localStorage.setItem("tareas", JSON.stringify(tareas));
}

function mostrarTareas() {
  lista.innerHTML = "";

  for (const [posicion, tarea] of tareas.entries()) {
    const elemento = document.createElement("li");
    const checkbox = document.createElement("input");
    const nombre = document.createElement("span");

    checkbox.type = "checkbox";
    checkbox.checked = tarea.completada;
    nombre.textContent = tarea.texto;

    checkbox.addEventListener("change", function () {
      tareas[posicion].completada = checkbox.checked;
      guardarTareas();
    });

    elemento.appendChild(checkbox);
    elemento.appendChild(nombre);
    lista.appendChild(elemento);
  }
}

function agregarTarea() {
  if (texto.value.trim() === "") {
    return;
  }

  tareas.push({
    texto: texto.value,
    completada: false
  });

  texto.value = "";
  guardarTareas();
  mostrarTareas();
}

function limpiarCompletadas() {
  tareas = tareas.filter((tarea) => {
    return tarea.completada === false;
  });

  guardarTareas();
  mostrarTareas();
}

agregar.addEventListener("click", agregarTarea);
limpiar.addEventListener("click", limpiarCompletadas);
mostrarTareas();
