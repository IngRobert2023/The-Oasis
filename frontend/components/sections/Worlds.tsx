"use client"

import { motion } from "framer-motion"

export default function Worlds() {
  return (
    <section id="mundos" className="px-16 py-16 bg-[#050816] overflow-hidden">

      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex justify-between items-center mb-12"
      >
        <h2 className="text-3xl font-bold">Mundos destacados</h2>
        <span className="text-violet-400 cursor-pointer hover:underline">
          Explorar todos →
        </span>
      </motion.div>

      {/* GRID */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

        {["Belong The Veil", "Other Life", "Academy", "OASIS Builder"].map((w, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.2 }}
            whileHover={{ scale: 1.05 }}
            className="rounded-2xl overflow-hidden border border-violet-500/20 bg-slate-900 cursor-pointer transition hover:shadow-[0_0_25px_rgba(124,58,237,0.4)]"
          >

            {/* IMAGE AREA */}
            <div className="h-52 bg-gradient-to-br from-violet-800/40 to-cyan-900/20 flex items-center justify-center text-xl font-bold">
              {w}
            </div>

            {/* TEXT */}
            <div className="p-4 text-gray-400 text-sm">
              Explora este universo.
            </div>

          </motion.div>
        ))}

      </div>

    </section>
  )
}