# Pagos y Suscripciones (Guía rápida)

Recomendadas: Stripe (Checkout), Paddle (todo-en-uno)

## Stripe Checkout (rápido)
1. Crea cuenta en https://dashboard.stripe.com/
2. Usa Checkout para redirigir al usuario a la pasarela de pago (servidor necesario para crear la sesión).

Ejemplo de servidor (Node/Express):
```js
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
app.post('/create-checkout-session', async (req, res) => {
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    mode: 'subscription',
    line_items: [{ price: 'price_XXXXX', quantity: 1 }],
    success_url: 'https://tudominio.com/success',
    cancel_url: 'https://tudominio.com/cancel',
  });
  res.json({ id: session.id });
});
```
3. En frontend redirige a Checkout con `stripe.redirectToCheckout({ sessionId })`.

Notas:
- Maneja webhooks en servidor para activar/desactivar cuentas.
- No expongas la clave secreta en el frontend.

Alternativa sencilla: Paddle si buscas una solución todo en uno.
