"use client"

import { useEffect, useState } from "react"

export default function ProfilePage() {
  const [user, setUser] = useState<any>(null)
  const [form, setForm] = useState({
    name: "",
    alias: "",
    avatar: ""
  })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const token = localStorage.getItem("token")

    fetch("http://localhost:4000/api/auth/me", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then(res => res.json())
      .then(data => {
        setUser(data)
        setForm({
          name: data.name || "",
          alias: data.alias || "",
          avatar: data.avatar || ""
        })
      })
  }, [])

  const handleUpdate = async () => {
    const token = localStorage.getItem("token")

    setLoading(true)

    await fetch("http://localhost:4000/api/auth/update", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(form)
    })

    setLoading(false)
    alert("Perfil actualizado ✅")
  }

  return (
    <div className="min-h-screen bg-[#050816] text-white p-10">

      <h1 className="text-3xl font-bold mb-10">Perfil 👤</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

        {/* INFO */}
        <div className="bg-slate-900 p-6 rounded-2xl border border-white/10">

          <h2 className="text-lg font-semibold mb-4">Información</h2>

          <div className="flex items-center gap-4 mb-6">
            <img
              src={form.avatar || "/images/logo.png"}
              className="w-20 h-20 rounded-full object-cover"
            />

            <div>
              <p className="font-medium">{user?.name}</p>
              <p className="text-sm text-gray-400">@{user?.alias || "user"}</p>
            </div>
          </div>

          <p className="text-sm text-gray-400">ID: #{user?.id}</p>
          <p className="text-sm mt-1">
            Plan: <span className="text-violet-400">{user?.is_pro ? "PRO" : "FREE"}</span>
          </p>

        </div>

        {/* EDIT */}
        <div className="bg-slate-900 p-6 rounded-2xl border border-white/10">

          <h2 className="text-lg font-semibold mb-4">Editar perfil</h2>

          <div className="space-y-4">

            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Nombre"
              className="w-full p-3 rounded-xl bg-black/40 border border-white/10"
            />

            <input
              value={form.alias}
              onChange={(e) => setForm({ ...form, alias: e.target.value })}
              placeholder="Alias"
              className="w-full p-3 rounded-xl bg-black/40 border border-white/10"
            />

            <input
              value={form.avatar}
              onChange={(e) => setForm({ ...form, avatar: e.target.value })}
              placeholder="URL de foto"
              className="w-full p-3 rounded-xl bg-black/40 border border-white/10"
            />

            <button
              onClick={handleUpdate}
              disabled={loading}
              className="w-full py-3 bg-violet-600 rounded-xl hover:scale-105 transition"
            >
              {loading ? "Guardando..." : "Guardar cambios"}
            </button>

          </div>

        </div>

      </div>

    </div>
  )
}