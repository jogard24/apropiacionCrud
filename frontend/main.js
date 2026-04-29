import { listarTareas } from "../backend/listarTareas.js";
import { crearTarea } from "../backend/crearTarea.js";
import { eliminarTarea } from "../backend/eliminarTarea.js";
import { actualizarTarea } from "../backend/actualizarTarea.js";

document.addEventListener("DOMContentLoaded", () => {
  listarTareas();

  document.getElementById("taskForm").addEventListener("submit", crearTarea);
  document.getElementById("taskList").addEventListener("click", eliminarTarea);
  document.getElementById("taskList").addEventListener("dblclick", actualizarTarea);
});
