# AGENTS — Instrucciones para agentes AI

Breve guía minimalista para que agentes AI trabajen eficientemente en este repositorio.

## Propósito
- Proveer comandos, convenciónes y enlaces a documentación que no sea trivial de descubrir.

## Comandos útiles
- `npm start`: arranca un servidor local en el puerto 8080 (script `start` en `package.json`).
- `npm run serve:ssl`: servidor local con SSL en 8443 para pruebas HTTPS.
- `npm run lint`: marcador (no hay linters configurados actualmente).

## Archivos clave (enlazados)
- [README.md](README.md) — descripción general, estructura y recomendaciones de despliegue.
- [index.html](index.html) — interfaz principal.
- [app.js](app.js) — lógica principal de la aplicación.
- [service-worker.js](service-worker.js) — comportamiento offline/caché.
- [manifest.json](manifest.json) — configuración PWA.
- [PRIVACY.md](PRIVACY.md) y [TERMS.md](TERMS.md) — plantillas legales; revisa antes de publicar.

## Convenciones y notas rápidas
- Proyecto PWA estático; no hay backend incluido en el repo.
- Ejecuta `npm start` o abre la carpeta en un servidor local para probar correctamente (no abrir por file://).
- Evita cambios en plantillas legales sin revisión.

## Qué incluir en futuras actualizaciones de estas instrucciones
- Instrucciones de build/CI si se añade pipeline.
- Hooks de pre-commit o linters cuando se integren.

Si necesitas que añada reglas más específicas (tests, CI, hooks), indícalo y lo creo.
