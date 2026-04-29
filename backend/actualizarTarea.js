import { listarTareas } from "./listarTareas.js";

export async function actualizarTarea(e) {
    const id = e.target.dataset.id;  // Obtiene el id de la tarea
    const nuevoTitulo = prompt("Nuevo nombre de la tarea:", e.target.textContent);  // Pide al usuario el nuevo título

    console.log("ID de tarea a actualizar:", id);
    console.log("Nuevo título:", nuevoTitulo);
    // Aquí ves qué tarea y qué texto se intenta actualizar
    if (nuevoTitulo) {  // Si el usuario escribió algo
        await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`, {
            method: "PATCH", // Envía petición PATCH al servidor
            body: JSON.stringify({ title: nuevoTitulo }), // Convierte el nuevo título en JSON
            headers: { "Content-Type": "application/json" }// Indica que el cuerpo es JSON
        });
            const data = await respuesta.json();
            console.log("Respuesta del servidor al actualizar:", data);
        listarTareas();
    }
}
