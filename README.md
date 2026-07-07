# CultivosAI

CultivosAI es una aplicación web progresiva (PWA) para análisis predictivo de cultivos que combina datos de suelo, clima, genética y nutrición. Está diseñada para ser comercializable y lista para instalar en dispositivos móviles y escritorio.

## Características principales

- Predicción de rendimiento basada en variables de suelo, clima y genética
- Recomendaciones de fertilización, ajuste de pH y riego
- Historial de usuario guardado localmente por correo electrónico
- PWA instalable y compatible con modo offline
- Interfaz responsive y visualización de métricas

## Estructura del proyecto

- `index.html` - Interfaz principal de la app
- `style.css` - Estilos visuales y responsive
- `app.js` - Lógica de predicción, historial y PWA
- `manifest.json` - Configuración de la app web progresiva
- `service-worker.js` - Cacheo offline de activos
- `icon.svg`, `icon-maskable.svg` - Iconos PWA

## Cómo probar la app

1. Abre `index.html` en un navegador moderno.
2. Rellena los datos de cultivo y usa el botón "Predicción personalizada".
3. Guarda e inicia sesión con un correo para visualizar el historial.
4. Usa el botón "Instalar app" si el navegador ofrece la opción PWA.

> Recomendación: para pruebas más fiables, abre la carpeta en un servidor local o usa la extensión Live Server de VS Code.

## Requisitos para despliegue comercial

- Asegúrate de alojar la app en HTTPS en producción.
- Verifica el `manifest.json` y los iconos en el web app manifest validator.
- Revisa el comportamiento de `service-worker.js` para actualizar caché con nuevos activos.
- Añade tu propia política de privacidad y términos de uso si planeas monetizar.

Para ayudarte, se han añadido plantillas legales al repositorio:

- `PRIVACY.md` — plantilla de Política de Privacidad (personaliza antes de publicar)
- `TERMS.md` — plantilla de Términos y Condiciones (revisión legal recomendada)

## Sugerencias de mejora

- Integrar autenticación real con backend para usuarios y datos en la nube.
- Añadir analytics y soporte multilenguaje.
- Agregar carga de datos reales desde sensores, APIs climáticas o base de datos.
- Integrar pagos o suscripciones si se desea comercializar como SaaS.

## Notas importantes

Esta app ofrece recomendaciones basadas en datos y no sustituye la asesoría técnica profesional en agricultura. Utiliza los resultados como apoyo para la toma de decisiones.
