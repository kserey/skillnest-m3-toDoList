// 1. VARIABLES Y ARREGLOS
let tareas = [];

// 2. USO DE OBJETOS PRECONSTRUIDOS (Date)
// MOSTRAR FECCHA ACTUAL
function mostrarFecha() {
    const fecha = new Date();
    const opciones = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('fecha-actual').textContent = fecha.toLocaleDateString('es-ES', opciones);
}

mostrarFecha();

// 3. FUNCIÓN PARA AGREGAR TAREA
function agregarTarea() {
    const inputTarea = document.getElementById('nuevaTarea');
    const textoTarea = inputTarea.value.trim();
    const mensajeError = document.getElementById('mensajeError');

    if (textoTarea === "") {
        mensajeError.textContent = "⚠️ Por favor, escribe una tarea válida.";

    } else {
        mensajeError.textContent = "";

        const nuevaTarea = {
            id: Math.random(),
            texto: textoTarea
        };

        tareas.push(nuevaTarea);

        inputTarea.value = "";

        mostrarTareas();
    }
}

// 4. FUNCIÓN PARA MOSTRAR TAREAS
function mostrarTareas() {
    const lista = document.getElementById('listaTareas');
    lista.innerHTML = "";

    tareas.forEach((tarea) => {
        const elementoLista = document.createElement('li');
        
        elementoLista.innerHTML = `
            <span>${tarea.texto}</span>
            <button class="btn-eliminar" onclick="eliminarTarea(${tarea.id})">Eliminar</button>
        `;

        lista.appendChild(elementoLista);
    });
}

// 5. FUNCIÓN PARA ELIMINAR TAREA
function eliminarTarea(id) {
    tareas = tareas.filter(tarea => tarea.id !== id);

    mostrarTareas();
}

// FUNCIONAMIENTO CON ENTER
document.getElementById('nuevaTarea').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        agregarTarea();
    }
});