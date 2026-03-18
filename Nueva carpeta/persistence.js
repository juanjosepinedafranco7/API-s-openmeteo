/**
 * ARCHIVO persistence.js
 * Funcionalidad: Funciones simples para almacenar en el navegador
 */

function guardarDatosLocal(datos) {
    // Convierte el objeto a texto para guardarlo
    localStorage.setItem("clima_guardado", JSON.stringify(datos));
}

function cargarDatosLocal() {
    // Lee el texto y lo convierte a objeto nuevamente
    const datosTexto = localStorage.getItem("clima_guardado");
    
    if (datosTexto !== null) {
        return JSON.parse(datosTexto);
    }
    
    return null; // Si no hay nada, regresa nulo
}