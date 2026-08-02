"use client"

import { useState } from "react"

export default function Sidebar() {

  const [active, setActive] = useState("Inicio")

  const items = [
    "Inicio",
    "Jarvis",
    "Mensajes",
    "Marketplace",
    "Educación",
    "Configuración"
  ]

  return (
    <div className="w-64 bg-black/40 backdrop-blur-xl border-r border-white/10 p-6 flex flex-col">

      <h2 className="text-xl font-bold mb-10 text-violet-400">
        THE OASIS
      </h2>

      <div className="space-y-3">

        {items.map((item) => (
          <div
            key={item}
            onClick={() => setActive(item)}
            className={`p-3 rounded-xl cursor-pointer transition ${
              active === item
                ? "bg-violet-600/20 text-white"
                : "text-gray-400 hover:text-white hover:bg-white/5"
            }`}
          >
            {item}
          </div>
        ))}

      </div>

      <div className="mt-auto text-sm text-gray-500">
        v1.0 OASIS
      </div>

    </div>
  )
}