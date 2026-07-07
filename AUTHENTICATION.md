# Integración de Autenticación (Guía rápida)

Opciones recomendadas:

1. Firebase Auth (rápida, sin servidor)
   - Pros: muy sencillo, SDKs para web, manejo de sesiones y proveedores (email, Google, etc.).
   - Contras: proveedor externo, modelo de precios.

Ejemplo mínimo (Web, CDN):

1. Crea un proyecto en Firebase y habilita Authentication (Email/Password o proveedor social).
2. Añade el SDK al `index.html` antes de `app.js`:
```html
<script src="https://www.gstatic.com/firebasejs/9.22.1/firebase-app-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/9.22.1/firebase-auth-compat.js"></script>
<script>
  const firebaseConfig = {
    apiKey: "TU_API_KEY",
    authDomain: "TU_PROYECTO.firebaseapp.com",
    projectId: "TU_PROYECTO",
  };
  firebase.initializeApp(firebaseConfig);
</script>
```
3. Ejemplo simple de registro/login en `app.js`:
```js
async function signup(email, password) {
  try {
    const userCred = await firebase.auth().createUserWithEmailAndPassword(email, password);
    return userCred.user;
  } catch (err) { console.error(err); throw err; }
}

async function login(email, password) {
  try {
    const userCred = await firebase.auth().signInWithEmailAndPassword(email, password);
    return userCred.user;
  } catch (err) { console.error(err); throw err; }
}
```
4. Guardar historial del usuario en Firestore (opcional):
```js
const db = firebase.firestore();
await db.collection('historial').add({ uid: user.uid, sample, result, timestamp: Date.now() });
```

2. Supabase (open-source friendly)
- Proporciona Auth + Postgres + Realtime. Ideal si prefieres evitar Firebase.
- Documentación: https://supabase.com/docs

Notas de seguridad:
- Nunca incluyas claves secretas en el frontend.
- Usa reglas de seguridad (Firestore) o políticas (Postgres) para validar datos.
- Considera usar Cloud Functions para lógica sensible.
