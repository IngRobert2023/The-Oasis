"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

export default function Login() {
  const router = useRouter()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()

    // 🔥 VALIDACIÓN
    if (!email || !password) {
      setError("Todos los campos son obligatorios")
      return
    }

    try {
      setLoading(true)
      setError("")

      const res = await fetch("http://localhost:4000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
      })

      // 🔥 evitar crash si backend falla
      let data = null
      try {
        data = await res.json()
      } catch {
        data = null
      }

      if (!res.ok) {
        setError(data?.message || "Error al iniciar sesión")
        return
      }

      // ✅ guardar sesión
      localStorage.setItem("token", data.token)
      localStorage.setItem("user", JSON.stringify(data.user))

      // ✅ redirigir
      router.push("/dashboard")

    } catch (err) {
      console.error("LOGIN ERROR:", err)
      setError("No se pudo conectar con el servidor")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#050816] px-6">

      <div className="w-full max-w-md p-10 rounded-3xl bg-slate-900/60 border border-violet-500/20 backdrop-blur-xl">

        <h2 className="text-3xl font-bold mb-6 text-center">
          Iniciar sesión
        </h2>

        <form onSubmit={handleLogin} className="space-y-5">

          {/* ERROR */}
          {error && (
            <div className="text-red-400 text-sm text-center">
              {error}
            </div>
          )}

          {/* EMAIL */}
          <input
            type="email"
            placeholder="Correo electrónico"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 rounded-xl bg-black/40 border border-white/10 focus:outline-none focus:border-violet-500"
          />

          {/* PASSWORD */}
          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 rounded-xl bg-black/40 border border-white/10 focus:outline-none focus:border-violet-500"
          />

          {/* BOTÓN */}
          <button
            disabled={loading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-500 disabled:opacity-50 hover:scale-[1.02] transition"
          >
            {loading ? "Entrando..." : "Entrar"}
          </button>

        </form>

        {/* REGISTER */}
        <p className="text-gray-400 text-sm text-center mt-6">
          ¿No tienes cuenta?{" "}
          <span
            onClick={() => router.push("/register")}
            className="text-violet-400 cursor-pointer hover:underline"
          >
            Crear cuenta
          </span>
        </p>

      </div>

    </div>
  )
}