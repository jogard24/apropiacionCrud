import { listarTareas } from "./listarTareas.js";

export async function eliminarTarea(e) {
    if (e.target.tagName === "LI") {  // Verifica que el clic fue en un <li>
        const id = e.target.dataset.id;    // Obtiene el id de la tarea
        console.log("ID de tarea a eliminar:", id);
        await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`, {
            method: "DELETE"// Envía petición DELETE al servidor
        });

        console.log("Respuesta del servidor al eliminar:", respuesta.status);
        // Aquí ves el código de estado (200 si fue ok)
        listarTareas();
    }
}
