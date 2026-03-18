/**
 * ARCHIVO service.js
 * Funcionalidad: Conectarse a Internet para traer datos del clima de forma sencilla
 */

async function buscarClima(ciudad) {
    try {
        // 1. Buscamos primero la ciudad para obtener Latitud y Longitud
        const urlGeocoding = `https://geocoding-api.open-meteo.com/v1/search?name=${ciudad}&count=1&language=es&format=json`;
        const repuestaGeo = await fetch(urlGeocoding);
        const datosGeo = await repuestaGeo.json();

        // Validamos si no hubo resultados
        if (!datosGeo.results || datosGeo.results.length === 0) {
            throw new Error("Ciudad no encontrada en el sistema.");
        }

        const datosCiudad = datosGeo.results[0];
        const lat = datosCiudad.latitude;
        const lon = datosCiudad.longitude;

        // 2. Buscamos el pronóstico con las coordenadas
        const urlClima = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,wind_speed_10m,weather_code&timezone=auto`;
        const respuestaClima = await fetch(urlClima);
        const datosClima = await respuestaClima.json();

        // Armamos un objeto limpio y fácil de entender
        return {
            city: `${datosCiudad.name}, ${datosCiudad.country}`,
            temp: datosClima.current.temperature_2m,
            wind: datosClima.current.wind_speed_10m,
            code: obtenerDescripcionClima(datosClima.current.weather_code),
            time: datosClima.current.time
        };
        
    } catch (error) {
        // Enviar el error a main.js para que lo muestre
        throw error;
    }
}

// Función sencilla de ayuda para convertir el código a texto
function obtenerDescripcionClima(codigo) {
    const climas = {
        0: 'Despejado ☀️',
        1: 'Mayormente Despejado 🌤️',
        2: 'Parcialmente Nublado ⛅',
        3: 'Nublado ☁️',
        45: 'Niebla 🌫️',
        48: 'Niebla Helada ❄️',
        51: 'Llovizna Ligera 🌦️',
        53: 'Llovizna Moderada 🌧️',
        55: 'Llovizna Fuerte 🌧️',
        61: 'Lluvia Leve ☔',
        63: 'Lluvia Moderada 🌧️',
        65: 'Lluvia Fuerte ⛈️',
        71: 'Nieve Leve 🌨️',
        73: 'Nieve Moderada ❄️',
        75: 'Nieve Fuerte ⛄',
        95: 'Tormenta ⚡',
        96: 'Tormenta con Granizo ⛈️',
        99: 'Tormenta Fuerte con Granizo 🌩️'
    };

    if (climas[codigo]) {
        return climas[codigo];
    } else {
        return "Desconocido ❓ (" + codigo + ")";
    }
}