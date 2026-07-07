# Analytics y Soporte Multilenguaje

## Analytics
Recomendaciones:
- GA4 (Google Analytics) o alternativas centradas en privacidad como Plausible o Fathom.
- Para GA4, usa gtag.js y evita enviar PII.

Ejemplo (GA4):
```html
<!-- en index.html, antes de cerrar head -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

Alternativa ligera:
- Plausible: sencillo, pago y orientado a privacidad.

## i18n (internacionalización)
Sugerencia práctica: `i18next` o `vanilla` con JSON por idioma.

Estructura recomendada:
- `i18n/en.json`
- `i18n/es.json`

Carga dinámica de recursos y función `t(key)` para renderizar texto.

Ejemplo mínimo con i18next CDN:
```html
<script src="https://unpkg.com/i18next@21.8.11/dist/umd/i18next.min.js"></script>
<script>
  i18next.init({ lng: 'es', resources: { es: { translation: { "title": "CultivosAI" } } } })
    .then(()=> document.querySelector('h1').textContent = i18next.t('title'));
</script>
```

Notas:
- Mantén textos fuera del JS principal para facilitar traducción.
- Considera `formatjs` para plural y formatos avanzados.
