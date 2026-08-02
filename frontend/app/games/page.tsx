"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

export default function GamesPage() {
  const [games, setGames] = useState<any[]>([])
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  const router = useRouter()

  // 🔥 cargar juegos
  const fetchGames = async () => {
    try {
      const res = await fetch("http://localhost:4000/api/games")
      const data = await res.json()
      setGames(data)
    } catch (error) {
      console.error("Error cargando juegos:", error)
    }
  }

  useEffect(() => {
    fetchGames()

    // 🔥 cargar usuario (para detectar admin)
    const stored = localStorage.getItem("user")
    if (stored) {
      setUser(JSON.parse(stored))
    }
  }, [])

  // 🔥 detectar rol admin
  const isAdmin =
    user?.role === "admin" || user?.role === "superadmin"

  // 🔥 eliminar juego (CORREGIDO)
  const handleDelete = async (id: number) => {

    const confirmDelete = confirm("⚠️ ¿Seguro que quieres eliminar este juego?")
    if (!confirmDelete) return

    try {
      setLoading(true)

      const token = localStorage.getItem("token")

      if (!token) {
        alert("❌ No estás autenticado")
        return
      }

      const res = await fetch(`http://localhost:4000/api/games/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      // 🔥 manejar respuestas SIN romper el JSON
      let data: any = {}
      try {
        data = await res.json()
      } catch {
        data = {}
      }

      // 🔥 manejo de estados HTTP correcto
      if (res.status === 404) {
        alert("⚠️ El juego ya no existe")
        fetchGames()
        return
      }

      if (res.status === 403) {
        alert("❌ No tienes permisos (vuelve a iniciar sesión)")
        return
      }

      if (!res.ok) {
        alert(data.message || "❌ Error eliminando juego")
        console.error("Error:", data)
        return
      }

      alert("✅ Juego eliminado correctamente")

      // 🔥 refrescar lista
      fetchGames()

    } catch (error) {
      console.error("Error eliminando:", error)
      alert("❌ Error de conexión con el servidor")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#050816] text-white p-10">

      <h1 className="text-4xl font-bold mb-10">
        🎮 Juegos disponibles
      </h1>

      {/* 🔥 PANEL ADMIN */}
      {isAdmin && (
        <div className="mb-8 p-6 bg-violet-900/20 border border-violet-500/20 rounded-xl flex items-center justify-between">

          <div>
            <h2 className="text-lg font-semibold">
              Panel Administrador 🎮
            </h2>
            <p className="text-sm text-gray-400">
              Control total de juegos
            </p>
          </div>

          <button
            onClick={() => router.push("/dashboard/admin")}
            className="px-5 py-2 bg-gradient-to-r from-violet-600 to-fuchsia-500 rounded-lg"
          >
            Gestionar juegos
          </button>

        </div>
      )}

      {/* 🔥 GRID DE JUEGOS */}
      <div className="grid md:grid-cols-3 gap-6">

        {games.map((game) => (
          <div
            key={game.id}
            className="bg-slate-900 rounded-2xl overflow-hidden border border-violet-500/20 hover:border-violet-500/40 transition"
          >

            <img
              src={game.thumbnail || "/images/default-game.jpg"}
              className="w-full h-40 object-cover"
            />

            <div className="p-4">

              <h2 className="font-bold text-lg">{game.title}</h2>

              <p className="text-sm text-gray-400 mb-4">
                {game.description}
              </p>

              {/* 🔥 BOTÓN JUGAR */}
              <button
                onClick={() => router.push(`/games/${game.id}`)}
                className="bg-violet-600 px-4 py-2 rounded w-full hover:bg-violet-700 transition"
              >
                Jugar
              </button>

              {/* 🔥 BOTÓN ELIMINAR SOLO ADMIN */}
              {isAdmin && (
                <button
                  disabled={loading}
                  onClick={() => handleDelete(game.id)}
                  className="mt-3 w-full bg-red-600 px-4 py-2 rounded hover:bg-red-700 transition disabled:opacity-50"
                >
                  {loading ? "Eliminando..." : "Eliminar"}
                </button>
              )}

            </div>

          </div>
        ))}

      </div>

    </div>
  )
}