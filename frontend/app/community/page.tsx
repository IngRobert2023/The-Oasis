"use client"

import { motion } from "framer-motion"

export default function Community() {
  return (
    <section id="community" className="px-6 md:px-16 py-20 bg-[#050816]">

      <div className="rounded-3xl border border-violet-500/20 bg-gradient-to-r from-[#0b0f2a] to-[#1a0f3a] p-10 md:p-14">

        <div className="grid lg:grid-cols-2 gap-10 items-center">

          {/* TEXTO */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >

            <h2 className="text-4xl font-bold mb-4">
              Únete a la{" "}
              <span className="bg-gradient-to-r from-violet-400 to-fuchsia-500 bg-clip-text text-transparent">
                Comunidad
              </span>
            </h2>

            <p className="text-gray-400 mb-6">
              Conecta con personas, comparte proyectos, colabora en tiempo real
              y construye el futuro dentro de THE OASIS.
            </p>

            <button className="px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-500">
              Explorar comunidad 🚀
            </button>

          </motion.div>

          {/* TARJETAS */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-4"
          >

            {[
              "Foros en tiempo real",
              "Chats globales",
              "Grupos por intereses",
              "Colaboración en proyectos"
            ].map((item, i) => (
              <div
                key={i}
                className="p-5 rounded-xl border border-violet-500/20 bg-black/30 text-sm text-gray-300"
              >
                {item}
              </div>
            ))}

          </motion.div>

        </div>

      </div>

    </section>
  )
}