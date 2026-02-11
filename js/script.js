function mostrarSeccion(id) {

    // Ocultar todas las secciones
    const secciones = document.querySelectorAll(".seccion");
    secciones.forEach(seccion => {
        seccion.classList.remove("activa");
    });

    // Mostrar la seleccionada
    document.getElementById(id).classList.add("activa");

    // Manejo profesional del fondo
    document.body.classList.remove("seccionDescarga");

    if (id === "descargar") {
        document.body.classList.add("seccionDescarga");
    }
}

