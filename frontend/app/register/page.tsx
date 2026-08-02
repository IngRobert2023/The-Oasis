"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

export default function Register() {
  const router = useRouter()

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!name || !email || !password) {
      alert("Todos los campos son obligatorios")
      return
    }

    try {
      setLoading(true)

      const res = await fetch("http://localhost:4000/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, email, password })
      })

      const data = await res.json()

      if (!res.ok) {
        alert(data.message || "Error al registrarse")
        return
      }

      alert("Cuenta creada correctamente")
      router.push("/login")

    } catch (error) {
      console.error(error)
      alert("Error de conexión con el servidor")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#050816] px-6">

      <div className="w-full max-w-md p-10 rounded-3xl bg-slate-900/60 border border-violet-500/20 backdrop-blur-xl">

        <h2 className="text-3xl font-bold mb-6 text-center">
          Crear cuenta
        </h2>

        <form onSubmit={handleRegister} className="space-y-5">

          <input
            type="text"
            placeholder="Nombre"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-3 rounded-xl bg-black/40 border border-white/10"
          />

          <input
            type="email"
            placeholder="Correo"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 rounded-xl bg-black/40 border border-white/10"
          />

          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 rounded-xl bg-black/40 border border-white/10"
          />

          <button
            disabled={loading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-500 disabled:opacity-50 hover:scale-[1.02] transition"
          >
            {loading ? "Creando..." : "Registrarse"}
          </button>

        </form>

        {/* 🔥 NUEVO: LINK A LOGIN */}
        <p className="text-gray-400 text-sm text-center mt-6">
          ¿Ya tienes cuenta?{" "}
          <span
            onClick={() => router.push("/login")}
            className="text-violet-400 cursor-pointer hover:underline"
          >
            Iniciar sesión
          </span>
        </p>

      </div>

    </div>
  )
}