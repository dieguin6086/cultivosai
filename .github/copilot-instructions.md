# Instrucciones para GitHub Copilot / agentes AI

Propósito: ayudar a agentes AI a entender rápidamente este repositorio y actuar de forma segura y útil.

Resumen rápido
- Proyecto: PWA estática llamada "CultivosAI".
- Ejecutar localmente: `npm start` (puerto 8080) o `npm run serve:ssl` (8443).
- No hay backend ni pipeline CI por defecto.

Archivos importantes
- `index.html`, `app.js`, `style.css`, `service-worker.js`, `manifest.json`, `README.md`, `AGENTS.md`.

Guías para el agente
- Antes de editar: revisar `README.md` y `AGENTS.md`.
- Cambios que toques: mantén la naturaleza estática del proyecto salvo que se añada un backend explícito.
- No modifiques plantillas legales (`PRIVACY.md`, `TERMS.md`) sin indicación explícita del mantenedor.

Comandos útiles (desde la raíz)
```bash
npm install
npm start
npm run serve:ssl
```

Objetivos de edición típicos
- Añadir linters o CI: documenta pasos en `AGENTS.md` y añade scripts en `package.json`.
- Añadir pruebas: preferir pruebas unitarias pequeñas que no alteren la experiencia PWA.
- Mejoras PWA: actualizar `manifest.json` e `service-worker.js` con cuidado para no romper la cache.

Comportamiento esperado del agente
- Ser minimalista y linkear a docs ya existentes (no duplicar contenido).
- Preferir cambios incrementales y testear en servidor local (`npm start`).
- Si la tarea es multi-paso, crear un plan breve y actualizar la lista de tareas en el repositorio.

Contacto
- Si necesitas permisos o confirmaciones, solicita al mantenedor antes de realizar cambios legales o de despliegue.
