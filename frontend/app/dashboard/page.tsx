"use client"

import { useEffect, useState } from "react"
import { useRouter, usePathname } from "next/navigation"

const services = [
  { name: "Videojuegos", route: "/games", pro: false },
  { name: "IA & Asistentes", route: "/ai", pro: true },
  { name: "Arquitectura 3D", route: "/3d", pro: true },
  { name: "Fotogrametría", route: "/scan", pro: true },
  { name: "Mensajería", route: "/chat", pro: false },
  { name: "Citas Online", route: "/dating", pro: true },
  { name: "Educación", route: "/education", pro: false },
  { name: "Entretenimiento", route: "/entertainment", pro: false },
  { name: "Developers Hub", route: "/dev", pro: true },
  { name: "Marketplace", route: "/market", pro: false }
]

export default function Dashboard() {
  const router = useRouter()
  const pathname = usePathname()

  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    const token = localStorage.getItem("token")

    if (!token) {
      router.push("/login")
      return
    }

    fetch("http://localhost:4000/api/auth/me", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then(res => res.json())
      .then(data => {
        setUser(data)
        localStorage.setItem("user", JSON.stringify(data))
      })
  }, [])

  const handleAccess = (service: any) => {
    if (service.pro && !user?.is_pro) {
      alert("🚀 Este módulo es PRO")
      return
    }

    router.push(service.route)
  }

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    router.push("/login")
  }

  const menuItem = (label: string, route: string, icon: string) => {
    const active = pathname === route

    return (
      <button
        onClick={() => router.push(route)}
        className={`w-full text-left px-3 py-2 rounded-lg transition flex items-center gap-2
        ${active ? "bg-violet-600 text-white" : "hover:bg-white/5 text-gray-300"}`}
      >
        <span>{icon}</span>
        {label}
      </button>
    )
  }

  return (
    <div className="min-h-screen bg-[#050816] text-white flex">

      {/* SIDEBAR */}
      <aside className="w-64 bg-black/50 border-r border-white/10 p-6 flex flex-col justify-between">

        {/* TOP */}
        <div>

          <h2 className="text-xl font-bold mb-8 tracking-wide">
            THE OASIS
          </h2>

          {/* MENU */}
          <div className="space-y-2">

            {menuItem("Dashboard", "/dashboard", "🏠")}
            {menuItem("Mis Proyectos", "/dashboard/projects", "📁")}
            {menuItem("Perfil", "/dashboard/profile", "👤")}
            {menuItem("Configuración", "/dashboard/settings", "⚙️")}

            {/* 🔥 ADMIN SOLO SI ES ADMIN */}
            {(user?.role === "admin" || user?.role === "superadmin") &&
              menuItem("Panel Admin", "/dashboard/admin", "🛠️")
            }

          </div>

          {/* PERFIL */}
          <div className="mt-10 border-t border-white/10 pt-6">

            <div
              onClick={() => router.push("/dashboard/profile")}
              className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition"
            >

              <img
                src={user?.avatar || "/images/logo.png"}
                className="w-12 h-12 rounded-full object-cover border border-white/10"
              />

              <div>
                <p className="text-sm font-semibold">
                  {user?.name || "Usuario"}
                </p>

                <p className="text-xs text-gray-400">
                  @{user?.alias || "user"}
                </p>
              </div>

            </div>

            <p className="text-xs text-gray-500 mt-3">
              ID: #{user?.id}
            </p>

            <p className="text-xs mt-1">
              Plan:{" "}
              <span className="text-violet-400">
                {user?.is_pro ? "PRO" : "FREE"}
              </span>
            </p>

            {/* 🔥 MOSTRAR ROL */}
            <p className="text-xs mt-1 text-yellow-400">
              Rol: {user?.role || "user"}
            </p>

            {/* LOGOUT */}
            <button
              onClick={handleLogout}
              className="mt-5 w-full text-left text-red-400 hover:text-red-500 text-sm"
            >
              🔓 Cerrar sesión
            </button>

          </div>

        </div>

        {/* BOTTOM */}
        {!user?.is_pro && (
          <div className="p-4 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-500 text-center shadow-lg">

            <p className="text-sm mb-2 font-medium">
              Desbloquea todo 🚀
            </p>

            <button
              onClick={() => router.push("/payment")}
              className="text-xs bg-black/30 px-4 py-1 rounded hover:bg-black/50 transition"
            >
              Upgrade a PRO
            </button>

          </div>
        )}

      </aside>

      {/* CONTENT */}
      <main className="flex-1 p-10">

        <div className="mb-10">
          <h1 className="text-3xl font-bold">
            Bienvenido {user?.name} 👋
          </h1>

          <p className="text-gray-400 mt-1">
            Explora tus servicios disponibles
          </p>
        </div>

        {/* SERVICES */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

          {services.map((s, i) => {
            const locked = s.pro && !user?.is_pro

            return (
              <div
                key={i}
                onClick={() => handleAccess(s)}
                className={`p-6 rounded-2xl cursor-pointer transition backdrop-blur-lg
                ${
                  locked
                    ? "bg-gray-800/40 text-gray-500"
                    : "bg-slate-900 border border-violet-500/20 hover:border-violet-500 hover:scale-105"
                }`}
              >

                <div className="text-3xl mb-3">
                  {locked ? "🔒" : "✨"}
                </div>

                <p className="font-medium">
                  {s.name}
                </p>

              </div>
            )
          })}

        </div>

      </main>

    </div>
  )
}