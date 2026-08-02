const Stripe = require("stripe")
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

exports.createCheckoutSession = async (req, res) => {
  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: { name: "OASIS PRO" },
            unit_amount: 1000
          },
          quantity: 1
        }
      ],
      success_url: "http://localhost:3000/dashboard",
      cancel_url: "http://localhost:3000/payment"
    })

    res.json({ url: session.url })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: "Error creando pago" })
  }
}

exports.webhook = (req, res) => {
  res.json({ received: true })
}