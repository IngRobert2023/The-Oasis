"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"

export default function Navbar() {  

  const router = useRouter()

  const [active, setActive] = useState("inicio")
  const [scrolled, setScrolled] = useState(false)

  const menuItems = [
    { name: "Inicio", id: "inicio" },
    { name: "Explorar", id: "explorar" },
    { name: "Servicios", id: "servicios" },
    { name: "Comunidad", id: "community", route: "/community" }, // 🔥 FIX
    { name: "Desarrolladores", id: "mundos" },
    { name: "Marketplace", id: "market", route: "/market" }
  ]

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleNavigation = (item: any) => {

    // 🔥 SI TIENE RUTA → NAVEGA
    if (item.route) {
      router.push(item.route)
      return
    }

    // 🔥 SI ES SECCIÓN → SCROLL
    const section = document.getElementById(item.id)

    if (section) {
      section.scrollIntoView({ behavior: "smooth" })
      setActive(item.id)
    }
  }

  return (
    <div className={`fixed top-0 left-0 w-full z-50 flex justify-between items-center px-16 py-5 transition-all duration-300 
    ${scrolled ? "bg-black/60 backdrop-blur-xl border-b border-white/10" : "bg-transparent"}
    `}>

      {/* LOGO */}
      <div 
        onClick={() => handleNavigation({ id: "inicio" })}
        className="flex items-center gap-3 cursor-pointer group"
      >
        <div className="w-8 h-8 border border-violet-400 rounded-full flex items-center justify-center text-violet-400 group-hover:rotate-12 transition">
          ✦
        </div>
        <div>
          <p className="text-xs tracking-widest text-gray-400">THE</p>
          <p className="font-bold text-lg group-hover:text-violet-400 transition">
            OASIS
          </p>
        </div>
      </div>

      {/* MENU */}
      <div className="hidden lg:flex gap-10 text-gray-300">

        {menuItems.map((item) => (
          <div
            key={item.id}
            onClick={() => handleNavigation(item)}
            className="relative cursor-pointer group"
          >
            <span
              className={`transition ${
                active === item.id ? "text-white" : "group-hover:text-white"
              }`}
            >
              {item.name}
            </span>

            <div
              className={`absolute left-0 -bottom-1 h-[2px] bg-violet-500 transition-all duration-300 ${
                active === item.id ? "w-full" : "w-0 group-hover:w-full"
              }`}
            />
          </div>
        ))}

      </div>

      {/* DERECHA */}
      <div className="flex items-center gap-5">

        <div className="text-gray-400 hover:text-white cursor-pointer transition text-lg">
          🔍
        </div>

        <button
          onClick={() => router.push("/login")}
          className="px-6 py-2 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-500"
        >
          Iniciar sesión
        </button>

      </div>

    </div>
  )
}