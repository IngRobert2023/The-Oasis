"use client"

import { useState } from "react"

export default function ProjectsPage() {
  const [projects] = useState<any[]>([])

  return (
    <div className="min-h-screen bg-[#050816] text-white p-10">

      <div className="flex justify-between items-center mb-10">

        <h1 className="text-3xl font-bold">
          Mis Proyectos 📁
        </h1>

        <button className="px-6 py-3 bg-violet-600 rounded-xl hover:scale-105 transition">
          + Nuevo Proyecto
        </button>

      </div>

      {/* EMPTY STATE */}
      {projects.length === 0 && (
        <div className="text-center mt-20">

          <p className="text-gray-400 mb-4">
            No tienes proyectos aún
          </p>

          <button className="px-6 py-3 bg-violet-600 rounded-xl">
            Crear tu primer proyecto
          </button>

        </div>
      )}

      {/* GRID FUTURO */}
      <div className="grid md:grid-cols-3 gap-6">

        {projects.map((p, i) => (
          <div key={i} className="bg-slate-900 p-5 rounded-xl">
            <h3>{p.name}</h3>
          </div>
        ))}

      </div>

    </div>
  )
}