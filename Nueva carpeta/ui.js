/**
 * ARCHIVO ui.js
 * Funcionalidad: Pintar cosas en la pantalla (HTML)
 */

function pintarClima(datos) {
    const contenedor = document.getElementById("result-container");
    
    // Convertir la fecha a un formato amigable
    const fecha = new Date(datos.time).toLocaleString();

    // Inyectar HTML directo sin tanta complicación
    contenedor.innerHTML = `
        <div class="clima-card">
            <h2>🌍 ${datos.city}</h2>
            <br>
            <p><strong>🌡️ Temperatura:</strong> ${datos.temp} °C</p>
            <p><strong>💨 Viento:</strong> ${datos.wind} km/h</p>
            <p><strong>☁️ Estado actual:</strong> ${datos.code}</p>
            <p><strong>⏱️ Medición:</strong> ${fecha}</p>
        </div>
    `;
}

function pintarError(mensaje) {
    const contenedor = document.getElementById("result-container");
    contenedor.innerHTML = `<div class="error">❌ Hubo un problema: ${mensaje}</div>`;
}

function pintarCargando() {
    const contenedor = document.getElementById("result-container");
    contenedor.innerHTML = `<div class="cargando">⏳ Buscando la ubicación en el mapa, por favor espera...</div>`;
}