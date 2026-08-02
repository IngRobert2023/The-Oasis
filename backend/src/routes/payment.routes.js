const express = require("express")
const router = express.Router()

const paymentController = require("../controllers/payment.controller")

// 🔥 crear pago
router.post("/create-checkout", paymentController.createCheckoutSession)

// 🔥 webhook
router.post(
  "/webhook",
  express.raw({ type: "application/json" }),
  paymentController.webhook
)

module.exports = router