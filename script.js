function cargarContenido(archivo, boton) {

    fetch(archivo)
        .then(respuesta => respuesta.text())
        .then(datos => {

            // Mostrar el contenido correspondiente
            document.getElementById("contenido").innerHTML = datos;

            // Quitar la selección de todos los botones
            const botones = document.querySelectorAll("nav button");

            botones.forEach(function(botonMenu) {
                botonMenu.classList.remove("activo");
            });

            // Marcar el botón seleccionado
            boton.classList.add("activo");

            // Bajar suavemente hasta el contenido nuevo
            document.getElementById("contenido").scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        })
        .catch(error => {
            console.log("Error al cargar el contenido:", error);

            document.getElementById("contenido").innerHTML =
                "<p>No se pudo cargar el contenido.</p>";
        });
}
