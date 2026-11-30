// Variables y tipos de datos
const titulo = "Comprar café";
let completada = false;
const prioridad = "alta";
let contador = 0;

console.log(typeof titulo, typeof completada);

contador = contador + 1;
console.log("Tareas:", contador);
console.log(`Tarea: ${titulo} (prioridad ${prioridad})`);

console.log("3" + 1);
console.log(Number("3") + 1);

// Validar títulos
function esTituloValido(titulo) {
  return titulo.length >= 3 && titulo.length <= 80;
}

if (esTituloValido(titulo)) {
  console.log("Título válido");
} else {
  console.log("El título es demasiado corto");
}

console.log(esTituloValido("Comprar café")); // true
console.log(esTituloValido("ab")); // false

function esValida(titulo) {
  return titulo.length >= 3 && titulo.length <= 80;
}

// Saludos
function saludar(nombre) {
  console.log(`Hola ${nombre}`);
}

saludar("ricardo"); // Hola ricardo
saludar("Luis"); // Hola Luis

// Recorrer y validar una lista de títulos
const titulosTareas = ["Comprar café", "Preparar el informe", "Leer"];

for (const tituloTarea of titulosTareas) {
  console.log(tituloTarea);
}

const tareasParaValidar = ["Comprar café", "Leer", "x"];
let validas = 0;

for (const tituloTarea of tareasParaValidar) {
  if (esTituloValido(tituloTarea)) {
    console.log(`OK: ${tituloTarea}`);
    validas = validas + 1;
  } else {
    console.log(`Muy corta: ${tituloTarea}`);
  }
}

console.log(`Válidas: ${validas} de ${tareasParaValidar.length}`);

// Crear y consultar un objeto de tarea
const tarea = {
  titulo: "Comprar café",
  prioridad: "alta",
  estado: "pendiente",
};

console.log(tarea.titulo);
console.log(tarea.estado);

// Trabajar con una lista de tareas
const tareas = [
  { titulo: "Comprar café", prioridad: "alta", estado: "pendiente" },
  { titulo: "Leer", prioridad: "baja", estado: "completada" },
];

tareas.push({
  titulo: "Preparar informe",
  prioridad: "media",
  estado: "pendiente",
});
tareas.push({ titulo: "Llamar", prioridad: "baja", estado: "pendiente" });

console.log("Total:", tareas.length);

for (const tareaActual of tareas) {
  console.log(`${tareaActual.titulo} (${tareaActual.estado})`);
}

const pendientes = tareas.filter(
  (tareaActual) => tareaActual.estado === "pendiente"
);
console.log("Pendientes:", pendientes.length);
console.log("Primera válida:", esValida(tareas[0].titulo));


// La lista de tareas: un arreglo de objetos.
// Crear una tarea solo si el título es válido. Devuelve true o false.
function crearTarea(titulo, prioridad) {
  if (!esTituloValido(titulo)) {
    console.log("Título no válido");
    return false;
  }
  tareas.push({ titulo: titulo, prioridad: prioridad, estado: "pendiente" });
  return true;
}

// Contar las pendientes.
function contarPendientes() {
  return tareas.filter(t => t.estado === "pendiente").length;
}

// Listar todas en la consola.
function listar() {
  for (const t of tareas) {
    console.log(`${t.titulo} (${t.prioridad}) - ${t.estado}`);
  }
}
const tituloPagina = document.querySelector("h1");
const lista = document.querySelector("#lista-tareas");
const primeraHecha = document.querySelector(".hecha");
const elementosTareas = document.querySelectorAll(".tarea");
for (const elementoTarea of elementosTareas) {
  console.log(elementoTarea.textContent);
}

console.log(tituloPagina.textContent);   // "Mi panel de actividades"

const campo = document.querySelector("#titulo");
console.log(campo.value);   // lo que haya escrito el usuario
