"use client"

import { useState } from "react"

export default function PaymentPage() {
  const [loading, setLoading] = useState(false)

  const handlePayment = async () => {
    try {
      setLoading(true)

      const token = localStorage.getItem("token")

      const res = await fetch("http://localhost:4000/api/payment/create-checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        }
      })

      const data = await res.json()

      if (!res.ok) {
        alert(data.message || "Error creando pago")
        return
      }

      // 🔥 REDIRECT A STRIPE
      window.location.href = data.url

    } catch (error) {
      console.error(error)
      alert("Error conectando con pagos")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#050816] text-white">

      <div className="bg-slate-900 p-10 rounded-3xl text-center border border-violet-500/20">

        <h1 className="text-3xl font-bold mb-6">
          Hazte PRO 🚀
        </h1>

        <p className="text-gray-400 mb-6">
          Desbloquea todas las funciones premium de OASIS
        </p>

        <button
          onClick={handlePayment}
          disabled={loading}
          className="px-8 py-3 bg-gradient-to-r from-violet-600 to-fuchsia-500 rounded-xl hover:scale-105 transition disabled:opacity-50"
        >
          {loading ? "Procesando..." : "Pagar $10"}
        </button>

      </div>

    </div>
  )
}