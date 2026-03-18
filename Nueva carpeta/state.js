/**
 * ARCHIVO state.js
 * Funcionalidad: Variables globales para que cualquier script pueda leer el estado
 */

let estadoClima = null;

function guardarEstadoAPI(datos) {
    estadoClima = datos;
}

function obtenerEstadoAPI() {
    return estadoClima;
}