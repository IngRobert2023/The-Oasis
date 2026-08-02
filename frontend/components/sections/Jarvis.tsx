"use client"

import { motion } from "framer-motion"
import { Brain, Clock, CheckCircle, Layers } from "lucide-react"
import { useRouter } from "next/navigation"

export default function Jarvis() {
  const router = useRouter()

  const features = [
    { icon: <Clock size={22} />, text: "Asistencia 24/7", route: "/ai" },
    { icon: <Brain size={22} />, text: "Respuestas inteligentes", route: "/ai" },
    { icon: <CheckCircle size={22} />, text: "Gestión de tareas", route: "/tasks" },
    { icon: <Layers size={22} />, text: "Integrado en OASIS", route: "/dashboard" }
  ]

  return (
    <section className="px-6 md:px-16 py-20 bg-[#050816]">

      <div
        className="
          relative rounded-3xl overflow-hidden border border-violet-500/20
          px-8 md:px-14 py-10
          min-h-[280px] md:min-h-[320px]
          bg-no-repeat bg-right bg-cover
        "
        style={{ backgroundImage: "url('/images/jarvis.png')" }}
      >

        {/* 🔥 overlay para contraste */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-transparent" />

        <div className="relative flex flex-col lg:flex-row items-center justify-between gap-8 h-full">

          {/* 🧠 TEXTO */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex-1"
          >

            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Conoce a{" "}
              <span className="bg-gradient-to-r from-violet-400 to-fuchsia-500 bg-clip-text text-transparent">
                Jarvis
              </span>
            </h2>

            <p className="text-gray-300 mb-6 max-w-lg">
              Tu asistente inteligente, siempre contigo.
              Resuelve, aprende, crea y gestiona todo en{" "}
              <span className="text-violet-400">THE OASIS</span> por ti.
            </p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => router.push("/ai")}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-500 shadow-lg shadow-violet-500/30"
            >
              Hablar con Jarvis 🎤
            </motion.button>

          </motion.div>

          {/* ⚡ FEATURES */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex-1 flex items-center justify-end gap-6 flex-wrap md:flex-nowrap"
          >

            {features.map((item, i) => (
              <div key={i} className="flex items-center gap-4">

                {/* línea separadora */}
                {i !== 0 && (
                  <div className="hidden md:block w-[1px] h-10 bg-white/20" />
                )}

                {/* item */}
                <div
                  onClick={() => router.push(item.route)}
                  className="
                    flex flex-col items-center text-center gap-2
                    min-w-[90px]
                    cursor-pointer transition
                    hover:scale-110
                  "
                >

                  <div className="text-violet-400">
                    {item.icon}
                  </div>

                  <p className="text-xs text-gray-300 leading-tight hover:text-white">
                    {item.text}
                  </p>

                </div>

              </div>
            ))}

          </motion.div>

        </div>

      </div>

    </section>
  )
}