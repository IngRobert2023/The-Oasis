"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"

export default function GameDetail() {
  const { id } = useParams()
  const [game, setGame] = useState<any>(null)
  const [ranking, setRanking] = useState<any[]>([])
  const [loadingFav, setLoadingFav] = useState(false)

  useEffect(() => {
    // 🔥 obtener juego
    fetch(`http://localhost:4000/api/games`)
      .then(res => res.json())
      .then(data => {
        const found = data.find((g: any) => g.id == id)
        setGame(found)
      })

    // 🔥 obtener ranking
    fetch(`http://localhost:4000/api/ranking/${id}`)
      .then(res => res.json())
      .then(data => setRanking(data))

  }, [id])

  // 🔥 guardar historial al jugar
  const handlePlay = async () => {
    const token = localStorage.getItem("token")

    if (!token) return

    await fetch("http://localhost:4000/api/history", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ game_id: id })
    })
  }

  // ⭐ FAVORITO
  const handleFavorite = async () => {
    const token = localStorage.getItem("token")

    if (!token) {
      alert("Debes iniciar sesión")
      return
    }

    try {
      setLoadingFav(true)

      await fetch("http://localhost:4000/api/favorites", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ game_id: id })
      })

      alert("⭐ Favorito actualizado")

    } catch (error) {
      console.error(error)
      alert("Error en favoritos")
    } finally {
      setLoadingFav(false)
    }
  }

  if (!game) return <p className="text-white p-10">Cargando...</p>

  return (
    <div className="min-h-screen bg-black text-white p-6">

      {/* HEADER */}
      <h1 className="text-3xl mb-4 font-bold">{game.title}</h1>

      {/* BOTONES */}
      <div className="flex gap-4 mb-6">

        <button
          onClick={handleFavorite}
          disabled={loadingFav}
          className="bg-yellow-500 px-4 py-2 rounded hover:scale-105 transition"
        >
          {loadingFav ? "..." : "⭐ Favorito"}
        </button>

      </div>

      {/* 🎮 JUEGO */}
      <div className="w-full h-[600px] border border-violet-500/20 rounded-xl overflow-hidden">
        <iframe
          src={game.url}
          className="w-full h-full"
          onLoad={handlePlay}
        />
      </div>

      {/* 🏆 RANKING */}
      <div className="mt-10 max-w-md">

        <h2 className="text-xl font-semibold mb-4">🏆 Ranking</h2>

        {ranking.length === 0 ? (
          <p className="text-gray-400 text-sm">No hay puntuaciones aún</p>
        ) : (
          ranking.map((r, i) => (
            <div
              key={i}
              className="flex justify-between py-2 border-b border-white/10 text-sm"
            >
              <span>{i + 1}. {r.name}</span>
              <span className="text-violet-400">{r.score}</span>
            </div>
          ))
        )}

      </div>

    </div>
  )
}