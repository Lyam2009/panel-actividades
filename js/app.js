const tareas = [
  {
    id: 1,
    titulo: "Comprar café",
    descripcion: "Pasar por la tienda al salir.",
    prioridad: "alta",
    estado: "pendiente",
  },
  {
    id: 2,
    titulo: "Leer",
    descripcion: "Terminar el capítulo pendiente.",
    prioridad: "baja",
    estado: "completada",
  },
  {
    id: 3,
    titulo: "Preparar el informe",
    descripcion: "",
    prioridad: "media",
    estado: "pendiente",
  },
];

let siguienteId = tareas.length + 1;
let filtroActual = "todas";

const listaTareas = document.querySelector("#lista-tareas");
const resumenTareas = document.querySelector("#resumen-tareas");
const mensajeVacio = document.querySelector("#mensaje-vacio");
const formulario = document.querySelector("#formulario-tarea");
const campoTitulo = document.querySelector("#titulo");
const campoDescripcion = document.querySelector("#descripcion");
const campoPrioridad = document.querySelector("#prioridad");
const mensajeFormulario = document.querySelector("#mensaje-formulario");
const filtros = document.querySelector(".filtros");

if (
  !listaTareas ||
  !resumenTareas ||
  !mensajeVacio ||
  !formulario ||
  !campoTitulo ||
  !campoDescripcion ||
  !campoPrioridad ||
  !mensajeFormulario ||
  !filtros
) {
  throw new Error("Faltan elementos necesarios del panel en index.html.");
}

function esTituloValido(titulo) {
  const tituloLimpio = titulo.trim();
  return tituloLimpio.length >= 3 && tituloLimpio.length <= 80;
}

function crearTarea(titulo, prioridad, descripcion) {
  const prioridadesValidas = ["baja", "media", "alta"];

  if (!esTituloValido(titulo) || !prioridadesValidas.includes(prioridad)) {
    return false;
  }

  tareas.push({
    id: siguienteId,
    titulo: titulo.trim(),
    descripcion: descripcion.trim(),
    prioridad,
    estado: "pendiente",
  });
  siguienteId += 1;
  return true;
}

function contarPendientes() {
  return tareas.filter((tarea) => tarea.estado === "pendiente").length;
}

function actualizarFiltros() {
  for (const boton of filtros.querySelectorAll("[data-filtro]")) {
    boton.setAttribute(
      "aria-pressed",
      String(boton.dataset.filtro === filtroActual)
    );
  }
}

function mostrarMensaje(texto, tipo = "") {
  mensajeFormulario.textContent = texto;
  mensajeFormulario.classList.remove("mensaje-error", "mensaje-exito");

  if (tipo) {
    mensajeFormulario.classList.add(`mensaje-${tipo}`);
  }
}

function crearTarjeta(tarea) {
  const tarjeta = document.createElement("li");
  tarjeta.classList.add("tarjeta-actividad");

  if (tarea.estado === "completada") {
    tarjeta.classList.add("tarea-completada");
  }

  const informacion = document.createElement("div");
  const titulo = document.createElement("h3");
  titulo.classList.add("tarea-titulo");
  titulo.textContent = tarea.titulo;
  informacion.appendChild(titulo);

  if (tarea.descripcion) {
    const descripcion = document.createElement("p");
    descripcion.classList.add("tarea-descripcion");
    descripcion.textContent = tarea.descripcion;
    informacion.appendChild(descripcion);
  }

  const metadatos = document.createElement("div");
  metadatos.classList.add("tarea-meta");

  const prioridad = document.createElement("span");
  prioridad.classList.add("badge-prioridad");
  prioridad.textContent = tarea.prioridad;
  metadatos.appendChild(prioridad);

  const estado = document.createElement("span");
  estado.classList.add("estado-tarea");
  estado.textContent =
    tarea.estado === "completada" ? "Completada" : "Pendiente";
  metadatos.appendChild(estado);
  informacion.appendChild(metadatos);

  const acciones = document.createElement("div");
  acciones.classList.add("acciones-tarea");

  const botonEstado = document.createElement("button");
  botonEstado.type = "button";
  botonEstado.dataset.accion = "alternar";
  botonEstado.dataset.id = String(tarea.id);
  botonEstado.textContent =
    tarea.estado === "completada" ? "Reabrir" : "Completar";
  botonEstado.setAttribute(
    "aria-label",
    `${tarea.estado === "completada" ? "Reabrir" : "Completar"} ${tarea.titulo}`
  );
  acciones.appendChild(botonEstado);

  const botonEliminar = document.createElement("button");
  botonEliminar.type = "button";
  botonEliminar.classList.add("boton-eliminar");
  botonEliminar.dataset.accion = "eliminar";
  botonEliminar.dataset.id = String(tarea.id);
  botonEliminar.textContent = "Eliminar";
  botonEliminar.setAttribute("aria-label", `Eliminar ${tarea.titulo}`);
  acciones.appendChild(botonEliminar);

  tarjeta.appendChild(informacion);
  tarjeta.appendChild(acciones);
  return tarjeta;
}

function renderizarTareas() {
  const tareasVisibles = tareas.filter(
    (tarea) => filtroActual === "todas" || tarea.estado === filtroActual
  );

  listaTareas.replaceChildren();

  for (const tarea of tareasVisibles) {
    listaTareas.appendChild(crearTarjeta(tarea));
  }

  const completadas = tareas.length - contarPendientes();
  resumenTareas.textContent = `Total: ${tareas.length} · Pendientes: ${contarPendientes()} · Completadas: ${completadas}`;

  mensajeVacio.hidden = tareasVisibles.length > 0;
  if (tareasVisibles.length === 0) {
    mensajeVacio.textContent =
      tareas.length === 0
        ? "Todavía no hay tareas. Puedes crear una con el formulario."
        : "No hay tareas en este filtro.";
  }
}

filtros.addEventListener("click", (evento) => {
  const objetivo = evento.target;
  const boton = objetivo instanceof Element
    ? objetivo.closest("button[data-filtro]")
    : null;

  if (!boton || !filtros.contains(boton)) {
    return;
  }

  filtroActual = boton.dataset.filtro;
  actualizarFiltros();
  renderizarTareas();
});

listaTareas.addEventListener("click", (evento) => {
  const objetivo = evento.target;
  const boton = objetivo instanceof Element
    ? objetivo.closest("button[data-accion]")
    : null;

  if (!boton || !listaTareas.contains(boton)) {
    return;
  }

  const id = Number(boton.dataset.id);
  const indice = tareas.findIndex((tarea) => tarea.id === id);

  if (indice === -1) {
    mostrarMensaje("No se encontró esa tarea.", "error");
    return;
  }

  if (boton.dataset.accion === "alternar") {
    const tarea = tareas[indice];
    tarea.estado =
      tarea.estado === "completada" ? "pendiente" : "completada";
    mostrarMensaje(
      tarea.estado === "completada"
        ? "Tarea marcada como completada."
        : "Tarea marcada como pendiente.",
      "exito"
    );
  } else if (boton.dataset.accion === "eliminar") {
    tareas.splice(indice, 1);
    mostrarMensaje("Tarea eliminada.", "exito");
  }

  renderizarTareas();
});

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  if (!esTituloValido(campoTitulo.value)) {
    campoTitulo.setAttribute("aria-invalid", "true");
    mostrarMensaje("El título debe tener entre 3 y 80 caracteres.", "error");
    campoTitulo.focus();
    return;
  }

  if (!["baja", "media", "alta"].includes(campoPrioridad.value)) {
    mostrarMensaje("Selecciona una prioridad válida.", "error");
    campoPrioridad.focus();
    return;
  }

  const creada = crearTarea(
    campoTitulo.value,
    campoPrioridad.value,
    campoDescripcion.value
  );

  if (!creada) {
    mostrarMensaje("No se pudo crear la tarea. Revisa los datos.", "error");
    return;
  }

  formulario.reset();
  campoTitulo.removeAttribute("aria-invalid");
  filtroActual = "todas";
  actualizarFiltros();
  renderizarTareas();
  mostrarMensaje("Tarea creada correctamente.", "exito");
  campoTitulo.focus();
});

campoTitulo.addEventListener("input", () => {
  if (esTituloValido(campoTitulo.value)) {
    campoTitulo.removeAttribute("aria-invalid");
    mostrarMensaje("");
  }
});

actualizarFiltros();
renderizarTareas();
