/**
 * ARCHIVO main.js
 * Funcionalidad: Unir todo cuando el usuario da click
 */

document.addEventListener("DOMContentLoaded", function() {
    const formulario = document.getElementById("weather-form");
    const entradaTexto = document.getElementById("city-input");

    // 1. Mostrar información guardada de la última vez que entró al sitio
    const datosAnteriores = cargarDatosLocal();
    if (datosAnteriores !== null) {
        guardarEstadoAPI(datosAnteriores);
        pintarClima(datosAnteriores);
    }

    // 2. Escuchar cuando el usuario da Enter o click en Buscar
    formulario.addEventListener("submit", async function(evento) {
        // Evitar que la página se reinicie
        evento.preventDefault();
        
        const ciudadCapturada = entradaTexto.value.trim();

        if (ciudadCapturada === "") {
            return; // No hacer nada si está vacío
        }

        // Mostrar el aviso de que estamos buscando
        pintarCargando();

        try {
            // Usamos las funciones sencillas definidas en los otros archivos
            const infoNueva = await buscarClima(ciudadCapturada);

            // Guardar para el futuro y mostrarlo
            guardarEstadoAPI(infoNueva);
            guardarDatosLocal(infoNueva);
            pintarClima(infoNueva);

            // Limpiar la casilla de texto
            entradaTexto.value = "";

        } catch (error) {
            // Si algo falla, pintar en rojo
            pintarError(error.message);
        }
    });

});