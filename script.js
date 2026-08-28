function cargarContenido(archivo, boton) {

    fetch(archivo)

        .then(function(respuesta) {

            return respuesta.text();

        })

        .then(function(contenido) {

            document.getElementById("contenido").innerHTML = contenido;


            // Buscar todos los botones del menú

            const botones = document.querySelectorAll("nav button");


            // Quitar la clase activo de todos los botones

            botones.forEach(function(botonMenu) {

                botonMenu.classList.remove("activo");

            });


            // Marcar como activo el botón seleccionado

            boton.classList.add("activo");

        })

        .catch(function(error) {

            document.getElementById("contenido").innerHTML =
                "<p>No se pudo cargar el contenido.</p>";

            console.log("Error:", error);

        });

}