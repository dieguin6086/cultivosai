# CI — Guía rápida para agentes AI

Este archivo explica el pipeline CI mínimo sugerido y cómo los agentes deben interactuar con él.

Resumen
- El repositorio es una PWA estática. La CI propuesta realiza instalación de dependencias y comprobaciones básicas.

Workflow (actual)
- Se añadió un workflow de GitHub Actions en `.github/workflows/ci.yml` que ejecuta:
  - `npm ci` — instala dependencias de forma reproducible
  - `npm run lint` — comprobación de estilo/linters (actualmente muestra "No linters configured")

Cómo extender la CI
- Para añadir tests: agrega un script `test` en `package.json` y actualiza `ci.yml` para ejecutar `npm test`.
- Para añadir linters: agrega scripts `lint` y dependencias (ESLint/Prettier), y documenta los comandos en `AGENTS.md`.
- Para build paso a paso: si introduces un proceso de bundling (esbuild/webpack), añade `npm run build` y una etapa de artefactos.

Pautas para agentes
- Antes de editar `ci.yml`, confirma incompatibilidades con infraestructura de despliegue.
- Mantén las acciones simples y reproducibles; preferir `npm ci` sobre `npm install` en CI.
- Añade comentarios en `ci.yml` cuando agregues pasos no triviales.

Enlaces
- [AGENTS.md](AGENTS.md)
- [README.md](README.md)
- [package.json](package.json)
