"use client"

import { motion } from "framer-motion"
import { Shield, Users, Globe } from "lucide-react"
import { useRouter } from "next/navigation"

export default function Wallet() {
  const router = useRouter()

  return (
    <section id="wallet" className="px-6 md:px-16 pb-20 bg-[#050816]">

      <div
        className="
          relative rounded-3xl overflow-hidden
          border border-violet-500/20
          px-8 md:px-14 py-12
          bg-gradient-to-r from-[#0b0f2a] to-[#1a0f3a]
        "
      >

        {/* 🔥 glow */}
        <div className="absolute w-[400px] h-[400px] bg-violet-600 blur-[160px] top-[-100px] left-[-100px] opacity-30" />
        <div className="absolute w-[300px] h-[300px] bg-fuchsia-500 blur-[140px] bottom-[-80px] right-[-80px] opacity-30" />

        <div className="relative grid lg:grid-cols-3 gap-10 items-center">

          {/* 🧠 TEXTO */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Tu mundo.{" "}
              <span className="text-violet-400">Tu bolsillo.</span> Tu futuro.
            </h2>

            <p className="text-gray-400 mb-6">
              Gestiona tus pagos, gana dinero y accede a todas las oportunidades en{" "}
              <span className="text-violet-400">OASIS Wallet</span>.
            </p>

            <button
              onClick={() => router.push("/wallet")}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-500 shadow-lg shadow-violet-500/30"
            >
              Ir a mi Wallet 💳
            </button>
          </motion.div>

          {/* 💳 IMAGEN CENTRAL */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="flex justify-center"
          >
            <img
              src="/images/wallet.png"
              className="w-48 md:w-64 drop-shadow-[0_0_40px_rgba(124,58,237,0.6)]"
            />
          </motion.div>

          {/* 📊 STATS */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="flex justify-between lg:flex-col gap-6"
          >
            {[
              { icon: <Shield />, label: "Transacciones seguras", value: "1M+" },
              { icon: <Users />, label: "Usuarios activos", value: "10M+" },
              { icon: <Globe />, label: "Países", value: "150+" }
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">

                <div className="text-violet-400">
                  {item.icon}
                </div>

                <div>
                  <p className="text-xs text-gray-400">{item.label}</p>
                  <p className="font-bold text-white">{item.value}</p>
                </div>

              </div>
            ))}
          </motion.div>

        </div>

      </div>

    </section>
  )
}