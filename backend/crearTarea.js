import { listarTareas } from "./listarTareas.js";
// Importa la función listarTareas para refrescar la lista

export async function crearTarea(e) {// Exporta la función para usarla en main.js
  e.preventDefault();  // Evita que el formulario recargue la página
  const nuevaTarea = {
    title: document.getElementById("taskInput").value,// Toma el texto del input
    completed: false    // Marca la tarea como no completada
  };

    console.log("Tarea a enviar:", nuevaTarea);  

  await fetch("https://jsonplaceholder.typicode.com/todos", {
    method: "POST",    // Envía petición POST al servidor
    body: JSON.stringify(nuevaTarea),    // Convierte la tarea en JSON
    headers: { "Content-Type": "application/json" }    // Indica que el cuerpo es JSON
  });


    const data = await respuesta.json();
    console.log("Respuesta del servidor al crear:", data);  
  // Aquí ves lo que devuelve el servidor
  listarTareas();
}
