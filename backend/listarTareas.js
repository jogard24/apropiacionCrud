
//buscamos el elemento con el id listaTarea que se guardara en listaTarea

//declaramos una funcion asincrona 
export async function listarTareas() {
    //El parámetro ?_limit=5 significa que queremos solo 5 tareas.
    //await detiene la ejecución hasta que llegue la respuesta.
  const respuesta = await fetch("https://jsonplaceholder.typicode.com/todos?_limit=5");//convierte la respuesta en formato json
// Hace petición GET al servidor y espera respuesta
  const tareas = await respuesta.json();
    // Convierte la respuesta en JSON (array de objetos)
      console.log("Lista de tareas recibida:", tareas);  
  const taskList = document.getElementById("taskList");
    // Selecciona el <ul> del DOM
  taskList.innerHTML = "";//Borra el contenido actual para evitar duplicados y asi comenzar una nueva lista 
    

  tareas.forEach(t => {//recorremos el array con foreach 
    const li = document.createElement("li");//creamos un nuevo elemento li
    li.textContent = t.title;//le asignamos al texto el titulo de la tarea
    li.dataset.id = t.id;//guardamos el id en dataset servira luego para eliminar o actualizar 
    taskList.appendChild(li);//agregamos con appenchild li a ul 
  });
}
//... get fetch-respuesta json -recorre datos-crea elementos 
