const rutasDatos = {
    vigiladores: "data/vigiladores.json",
    objetivos: "data/objetivos.json"
};

const clavesStorage = {
    asignaciones: "seguridadPrivadaAsignaciones",
    incidentes: "seguridadPrivadaIncidentes"
};

let vigiladores = [];
let objetivos = [];
let asignaciones = [];
let incidentes = [];

const elementos = {
    totalVigiladores: document.getElementById("totalVigiladores"),
    totalObjetivos: document.getElementById("totalObjetivos"),
    totalAsignaciones: document.getElementById("totalAsignaciones"),
    totalIncidentes: document.getElementById("totalIncidentes"),
    totalIncidentesAltos: document.getElementById("totalIncidentesAltos"),
    selectVigilador: document.getElementById("selectVigilador"),
    selectObjetivo: document.getElementById("selectObjetivo"),
    formAsignacion: document.getElementById("formAsignacion"),
    listaAsignaciones: document.getElementById("listaAsignaciones"),
    buscadorAsignaciones: document.getElementById("buscadorAsignaciones"),
    formIncidente: document.getElementById("formIncidente"),
    descripcionIncidente: document.getElementById("descripcionIncidente"),
    prioridadIncidente: document.getElementById("prioridadIncidente"),
    listaIncidentes: document.getElementById("listaIncidentes"),
    filtroPrioridad: document.getElementById("filtroPrioridad")
};

document.addEventListener("DOMContentLoaded", iniciarAplicacion);

async function iniciarAplicacion() {
    try {
        await cargarDatosIniciales();
        cargarDatosLocales();
        cargarSelects();
        registrarEventos();
        actualizarInterfaz();
    } catch (error) {
        mostrarMensaje("Error de carga", "No se pudieron cargar los datos JSON del sistema.", "error");
    }
}

async function cargarDatosIniciales() {
    const [respuestaVigiladores, respuestaObjetivos] = await Promise.all([
        fetch(rutasDatos.vigiladores),
        fetch(rutasDatos.objetivos)
    ]);

    if (!respuestaVigiladores.ok || !respuestaObjetivos.ok) {
        throw new Error("Archivos JSON no disponibles");
    }

    vigiladores = await respuestaVigiladores.json();
    objetivos = await respuestaObjetivos.json();
}

function cargarDatosLocales() {
    asignaciones = obtenerDesdeStorage(clavesStorage.asignaciones);
    incidentes = obtenerDesdeStorage(clavesStorage.incidentes);
}

function obtenerDesdeStorage(clave) {
    const datosGuardados = localStorage.getItem(clave);
    return datosGuardados ? JSON.parse(datosGuardados) : [];
}

function guardarEnStorage(clave, datos) {
    localStorage.setItem(clave, JSON.stringify(datos));
}

function cargarSelects() {
    llenarSelect(elementos.selectVigilador, vigiladores, "Seleccione un vigilador");
    llenarSelect(elementos.selectObjetivo, objetivos, "Seleccione un objetivo");
}

function llenarSelect(select, datos, textoInicial) {
    select.innerHTML = `<option value="">${textoInicial}</option>`;

    datos.forEach((item) => {
        const opcion = document.createElement("option");
        opcion.value = item.id;
        opcion.textContent = item.nombre;
        select.appendChild(opcion);
    });
}

function registrarEventos() {
    elementos.formAsignacion.addEventListener("submit", manejarAsignacion);
    elementos.formIncidente.addEventListener("submit", manejarIncidente);
    elementos.buscadorAsignaciones.addEventListener("input", renderizarAsignaciones);
    elementos.filtroPrioridad.addEventListener("change", renderizarIncidentes);
    elementos.listaAsignaciones.addEventListener("click", confirmarEliminacion);
    elementos.listaIncidentes.addEventListener("click", confirmarEliminacion);
}

function manejarAsignacion(evento) {
    evento.preventDefault();

    const vigiladorId = Number(elementos.selectVigilador.value);
    const objetivoId = Number(elementos.selectObjetivo.value);
    const vigilador = vigiladores.find((item) => item.id === vigiladorId);
    const objetivo = objetivos.find((item) => item.id === objetivoId);

    if (!vigilador || !objetivo) {
        mostrarMensaje("Datos incompletos", "Seleccioná un vigilador y un objetivo.", "warning");
        return;
    }

    const asignacionExistente = asignaciones.some((item) => item.vigiladorId === vigiladorId && item.objetivoId === objetivoId);

    if (asignacionExistente) {
        mostrarMensaje("Asignación duplicada", "Ese vigilador ya está asignado a ese objetivo.", "info");
        return;
    }

    const nuevaAsignacion = {
        id: Date.now(),
        vigiladorId,
        vigiladorNombre: vigilador.nombre,
        objetivoId,
        objetivoNombre: objetivo.nombre,
        fecha: obtenerFechaActual()
    };

    asignaciones.push(nuevaAsignacion);
    guardarEnStorage(clavesStorage.asignaciones, asignaciones);
    elementos.formAsignacion.reset();
    actualizarInterfaz();
    mostrarMensaje("Servicio asignado", "La asignación fue guardada correctamente.", "success");
}

function manejarIncidente(evento) {
    evento.preventDefault();

    const descripcion = elementos.descripcionIncidente.value.trim();
    const prioridad = elementos.prioridadIncidente.value;

    if (!descripcion || !prioridad) {
        mostrarMensaje("Datos incompletos", "Ingresá una descripción y seleccioná una prioridad.", "warning");
        return;
    }

    const nuevoIncidente = {
        id: Date.now(),
        descripcion,
        prioridad,
        fecha: obtenerFechaActual()
    };

    incidentes.push(nuevoIncidente);
    guardarEnStorage(clavesStorage.incidentes, incidentes);
    elementos.formIncidente.reset();
    actualizarInterfaz();
    mostrarMensaje("Incidente registrado", "El incidente fue guardado en el historial.", "success");
}

function actualizarInterfaz() {
    actualizarDashboard();
    renderizarAsignaciones();
    renderizarIncidentes();
}

function actualizarDashboard() {
    elementos.totalVigiladores.textContent = vigiladores.length;
    elementos.totalObjetivos.textContent = objetivos.length;
    elementos.totalAsignaciones.textContent = asignaciones.length;
    elementos.totalIncidentes.textContent = incidentes.length;
    elementos.totalIncidentesAltos.textContent = incidentes.filter((item) => item.prioridad === "Alta").length;
}

function renderizarAsignaciones() {
    const busqueda = elementos.buscadorAsignaciones.value.trim().toLowerCase();
    const asignacionesFiltradas = asignaciones.filter((item) => item.vigiladorNombre.toLowerCase().includes(busqueda));

    elementos.listaAsignaciones.innerHTML = "";

    if (asignacionesFiltradas.length === 0) {
        elementos.listaAsignaciones.innerHTML = `<p class="mensaje-vacio">No hay asignaciones para mostrar.</p>`;
        return;
    }

    asignacionesFiltradas.forEach((asignacion) => {
        const item = document.createElement("div");
        item.className = "item-lista";
        item.innerHTML = `
            <div>
                <h3>${asignacion.vigiladorNombre}</h3>
                <p>Objetivo: ${asignacion.objetivoNombre}</p>
                <p class="fecha">Fecha: ${asignacion.fecha}</p>
            </div>
            <button class="boton-eliminar" data-id="${asignacion.id}" data-tipo="asignacion">Eliminar</button>
        `;
        elementos.listaAsignaciones.appendChild(item);
    });
}

function renderizarIncidentes() {
    const prioridadSeleccionada = elementos.filtroPrioridad.value;
    const incidentesFiltrados = prioridadSeleccionada === "Todas"
        ? incidentes
        : incidentes.filter((item) => item.prioridad === prioridadSeleccionada);

    elementos.listaIncidentes.innerHTML = "";

    if (incidentesFiltrados.length === 0) {
        elementos.listaIncidentes.innerHTML = `<p class="mensaje-vacio">No hay incidentes para mostrar.</p>`;
        return;
    }

    incidentesFiltrados.forEach((incidente) => {
        const item = document.createElement("div");
        item.className = "item-lista";
        item.innerHTML = `
            <div>
                <h3>Incidente operativo</h3>
                <p>${incidente.descripcion}</p>
                <span class="prioridad prioridad-${incidente.prioridad.toLowerCase()}">${incidente.prioridad}</span>
                <p class="fecha">Fecha: ${incidente.fecha}</p>
            </div>
            <button class="boton-eliminar" data-id="${incidente.id}" data-tipo="incidente">Eliminar</button>
        `;
        elementos.listaIncidentes.appendChild(item);
    });
}

function confirmarEliminacion(evento) {
    const botonEliminar = evento.target.closest(".boton-eliminar");

    if (!botonEliminar) {
        return;
    }

    const id = Number(botonEliminar.dataset.id);
    const tipo = botonEliminar.dataset.tipo;

    Swal.fire({
        title: "¿Eliminar registro?",
        text: "Esta acción quitará el registro del sistema.",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Sí, eliminar",
        cancelButtonText: "Cancelar",
        confirmButtonColor: "#b42318",
        cancelButtonColor: "#63717b"
    }).then((resultado) => {
        if (!resultado.isConfirmed) {
            return;
        }

        if (tipo === "asignacion") {
            asignaciones = asignaciones.filter((item) => item.id !== id);
            guardarEnStorage(clavesStorage.asignaciones, asignaciones);
        }

        if (tipo === "incidente") {
            incidentes = incidentes.filter((item) => item.id !== id);
            guardarEnStorage(clavesStorage.incidentes, incidentes);
        }

        actualizarInterfaz();
        mostrarMensaje("Registro eliminado", "El registro fue eliminado correctamente.", "success");
    });
}

function obtenerFechaActual() {
    return new Date().toLocaleDateString("es-AR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
    });
}

function mostrarMensaje(titulo, texto, icono) {
    Swal.fire({
        title: titulo,
        text: texto,
        icon: icono,
        confirmButtonColor: "#2f8f83"
    });
}
