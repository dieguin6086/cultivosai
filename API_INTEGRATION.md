# Integración de APIs climáticas y sensores

## APIs climáticas (ejemplo OpenWeatherMap)
1. Regístrate y obtén una API key en https://openweathermap.org/
2. Ejemplo de petición para obtener clima por ciudad:
```js
const key = 'TU_OPENWEATHER_KEY';
const ciudad = 'Valle%20Central';
fetch(`https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&units=metric&appid=${key}`)
  .then(r => r.json())
  .then(data => console.log(data));
```
3. Integra `data.main.temp`, `data.main.humidity`, `data.rain?.['1h']` en `makeSampleFromForm()` cuando el usuario elija cargar datos desde API.

## Sensores locales (IoT)
- Recomendado: enviar datos a tu backend mediante HTTP o MQTT.
- Backend simple: una función Cloud (AWS Lambda / Cloud Run / Supabase Edge) que acepte `POST` con JSON y lo almacene en la base.

## Buenas prácticas
- Cachea respuestas climáticas con TTL para evitar límites de cuota.
- Normaliza unidades antes de alimentar el motor predictivo.
- Asegura endpoints con API keys o tokens.
