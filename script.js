let contenedor = document.getElementById("contenedorTareas");

window.onload = function () {

    let tareas = JSON.parse(localStorage.getItem("tareas")) || [];

    tareas.forEach(tarea => {
        crearTarea(
            tarea.titulo,
            tarea.descripcion,
            tarea.fecha,
            tarea.hora,
            tarea.categoria,
            tarea.prioridad
        );
    });

}

function agregarTarea() {

    let titulo = document.getElementById("titulo").value;
    let descripcion = document.getElementById("descripcion").value;
    let fecha = document.getElementById("fecha").value;
    let hora = document.getElementById("hora").value;
    let categoria = document.getElementById("categoria").value;
    let prioridad = document.getElementById("prioridad").value;

    if (titulo === "" || descripcion === "") {
        alert("Completa los campos");
        return;
    }

    crearTarea(
        titulo,
        descripcion,
        fecha,
        hora,
        categoria,
        prioridad
    );

    guardarTarea(
        titulo,
        descripcion,
        fecha,
        hora,
        categoria,
        prioridad
    );

    limpiarCampos();
}

function crearTarea(
    titulo,
    descripcion,
    fecha,
    hora,
    categoria,
    prioridad
) {

    let tarea = document.createElement("div");

    tarea.classList.add("tarea");

    tarea.innerHTML = `
    
        <h2>${titulo}</h2>

        <p>${descripcion}</p>

        <div class="info">
            <div class="tag">📅 ${fecha}</div>
            <div class="tag">⏰ ${hora}</div>
            <div class="tag">📂 ${categoria}</div>
            <div class="tag">🔥 ${prioridad}</div>
        </div>

        <div class="botones">
            <button class="editar">Editar</button>
            <button class="eliminar">Eliminar</button>
            <button class="completar">Completar</button>
        </div>
    
    `;

    let botonEliminar = tarea.querySelector(".eliminar");

    botonEliminar.onclick = function () {

        tarea.remove();

        actualizarLocalStorage();
    }

    let botonCompletar = tarea.querySelector(".completar");

    botonCompletar.onclick = function () {

        tarea.classList.toggle("completada");

    }

    let botonEditar = tarea.querySelector(".editar");

    botonEditar.onclick = function () {

        let nuevoTitulo = prompt("Nuevo título", titulo);

        let nuevaDescripcion = prompt("Nueva descripción", descripcion);

        if (nuevoTitulo && nuevaDescripcion) {

            tarea.querySelector("h2").innerText = nuevoTitulo;

            tarea.querySelector("p").innerText = nuevaDescripcion;

            actualizarLocalStorage();
        }
    }

    contenedor.appendChild(tarea);
}

function guardarTarea(
    titulo,
    descripcion,
    fecha,
    hora,
    categoria,
    prioridad
) {

    let tareas = JSON.parse(localStorage.getItem("tareas")) || [];

    tareas.push({
        titulo,
        descripcion,
        fecha,
        hora,
        categoria,
        prioridad
    });

    localStorage.setItem("tareas", JSON.stringify(tareas));
}

function actualizarLocalStorage() {

    let tareasActuales = [];

    document.querySelectorAll(".tarea").forEach(tarea => {

        tareasActuales.push({

            titulo: tarea.querySelector("h2").innerText,

            descripcion: tarea.querySelector("p").innerText,

            fecha: tarea.querySelectorAll(".tag")[0].innerText,

            hora: tarea.querySelectorAll(".tag")[1].innerText,

            categoria: tarea.querySelectorAll(".tag")[2].innerText,

            prioridad: tarea.querySelectorAll(".tag")[3].innerText

        });

    });

    localStorage.setItem("tareas", JSON.stringify(tareasActuales));
}

function limpiarCampos() {

    document.getElementById("titulo").value = "";
    document.getElementById("descripcion").value = "";
    document.getElementById("fecha").value = "";
    document.getElementById("hora").value = "";
}

document.addEventListener("keypress", function(event) {

    if (event.key === "Enter") {
        agregarTarea();
    }

});