exports.webhook = async (req, res) => {
  const sig = req.headers["stripe-signature"]

  let event

  try {
    event = stripe.webhooks.constructEvent(
      req.rawBody,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    )
  } catch (err) {
    console.error("❌ Webhook error:", err.message)
    return res.status(400).send(`Webhook Error: ${err.message}`)
  }

  // 🔥 PAGO COMPLETADO
  if (event.type === "checkout.session.completed") {
    const session = event.data.object

    const userId = session.metadata.userId

    console.log("💰 Pago de usuario:", userId)

    await db.query(
      "UPDATE users SET role='pro', is_pro=true WHERE id = $1",
      [userId]
    )
  }

  res.json({ received: true })
}