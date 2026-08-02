"use client"

import { useRouter } from "next/navigation"
import { useEffect } from "react"

export default function ModuleGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter()

  // 🔥 SIMULACIÓN (luego lo conectamos real)
  const isLogged = true
  const isPro = false

  useEffect(() => {
    if (!isLogged) {
      router.push("/login")
    }
  }, [])

  if (!isLogged) return null

  if (!isPro) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-[#050816] text-white px-6 text-center">

        <h2 className="text-4xl font-bold mb-4">
          Acceso Premium
        </h2>

        <p className="text-gray-400 mb-6 max-w-md">
          Este módulo es exclusivo para usuarios PRO.
          Mejora tu experiencia y desbloquea todo el potencial de OASIS.
        </p>

        <button
          onClick={() => router.push("/upgrade")}
          className="px-8 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-500"
        >
          Hacerme PRO
        </button>

      </div>
    )
  }

  return <>{children}</>
}