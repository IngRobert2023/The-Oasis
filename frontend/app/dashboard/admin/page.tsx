"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { getUserFromToken } from "@/utils/auth"

export default function AdminPage() {
  const router = useRouter()

  const [games, setGames] = useState([])
  const [loading, setLoading] = useState(true)

  const [form, setForm] = useState({
    title: "",
    description: "",
    url: ""
  })

  // 🔥 PROTEGER RUTA
  useEffect(() => {
    const user = getUserFromToken()

    if (!user || (user.role !== "admin" && user.role !== "superadmin")) {
      router.push("/dashboard")
    } else {
      setLoading(false)
      fetchGames()
    }
  }, [])

  const token =
    typeof window !== "undefined"
      ? localStorage.getItem("token")
      : null

  // 🔄 OBTENER JUEGOS
  const fetchGames = async () => {
    try {
      const res = await fetch("http://localhost:4000/api/games")
      const data = await res.json()
      setGames(data)
    } catch (error) {
      console.error("Error cargando juegos", error)
    }
  }

  // ➕ CREAR
  const handleCreate = async () => {
    if (!form.title || !form.url) {
      alert("Título y URL son obligatorios")
      return
    }

    await fetch("http://localhost:4000/api/games", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(form)
    })

    setForm({ title: "", description: "", url: "" })
    fetchGames()
  }

  // ❌ ELIMINAR
  const handleDelete = async (id: number) => {
    await fetch(`http://localhost:4000/api/games/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`
      }
    })

    fetchGames()
  }

  if (loading) {
    return <p className="text-white p-10">Verificando acceso...</p>
  }

  return (
    <div className="p-10 text-white bg-black min-h-screen">

      <h1 className="text-3xl mb-6">Panel Admin 🎮</h1>

      {/* FORM */}
      <div className="mb-10 space-y-3 max-w-xl">

        <input
          value={form.title}
          placeholder="Título"
          onChange={e => setForm({ ...form, title: e.target.value })}
          className="p-2 w-full bg-gray-900 rounded"
        />

        <input
          value={form.description}
          placeholder="Descripción"
          onChange={e => setForm({ ...form, description: e.target.value })}
          className="p-2 w-full bg-gray-900 rounded"
        />

        <input
          value={form.url}
          placeholder="URL del juego (/games/mi-juego/index.html)"
          onChange={e => setForm({ ...form, url: e.target.value })}
          className="p-2 w-full bg-gray-900 rounded"
        />

        <button
          onClick={handleCreate}
          className="bg-violet-600 px-4 py-2 rounded hover:scale-105 transition"
        >
          Crear juego
        </button>

      </div>

      {/* LISTA */}
      <div className="space-y-4">

        {games.map((g: any) => (
          <div
            key={g.id}
            className="p-4 bg-gray-800 rounded flex justify-between items-center"
          >

            <div>
              <p className="font-bold">{g.title}</p>
              <p className="text-sm text-gray-400">{g.description}</p>
              <p className="text-xs text-violet-400">{g.url}</p>
            </div>

            <button
              onClick={() => handleDelete(g.id)}
              className="bg-red-600 px-3 py-1 rounded hover:bg-red-700"
            >
              Eliminar
            </button>

          </div>
        ))}

      </div>

    </div>
  )
}