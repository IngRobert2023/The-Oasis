"use client"

import { useState, useEffect } from "react"

export default function AdminPage() {
  const [games, setGames] = useState([])
  const [form, setForm] = useState({
    title: "",
    description: "",
    url: ""
  })

  const token = typeof window !== "undefined"
    ? localStorage.getItem("token")
    : null

  const fetchGames = async () => {
    const res = await fetch("http://localhost:4000/api/games")
    const data = await res.json()
    setGames(data)
  }

  useEffect(() => {
    fetchGames()
  }, [])

  const handleCreate = async () => {
    await fetch("http://localhost:4000/api/games", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(form)
    })

    fetchGames()
  }

  const handleDelete = async (id: number) => {
    await fetch(`http://localhost:4000/api/games/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`
      }
    })

    fetchGames()
  }

  return (
    <div className="p-10 text-white bg-black min-h-screen">

      <h1 className="text-3xl mb-6">Panel Admin 🎮</h1>

      {/* FORM */}
      <div className="mb-10 space-y-3">
        <input
          placeholder="Título"
          onChange={e => setForm({ ...form, title: e.target.value })}
          className="p-2 w-full bg-gray-900"
        />

        <input
          placeholder="Descripción"
          onChange={e => setForm({ ...form, description: e.target.value })}
          className="p-2 w-full bg-gray-900"
        />

        <input
          placeholder="URL del juego"
          onChange={e => setForm({ ...form, url: e.target.value })}
          className="p-2 w-full bg-gray-900"
        />

        <button
          onClick={handleCreate}
          className="bg-violet-600 px-4 py-2 rounded"
        >
          Crear juego
        </button>
      </div>

      {/* LISTA */}
      <div className="space-y-4">
        {games.map((g: any) => (
          <div key={g.id} className="p-4 bg-gray-800 rounded flex justify-between">

            <div>
              <p className="font-bold">{g.title}</p>
              <p className="text-sm text-gray-400">{g.description}</p>
            </div>

            <button
              onClick={() => handleDelete(g.id)}
              className="bg-red-600 px-3 py-1 rounded"
            >
              Eliminar
            </button>

          </div>
        ))}
      </div>

    </div>
  )
}