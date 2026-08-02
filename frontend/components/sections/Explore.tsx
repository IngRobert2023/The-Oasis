"use client"

import { motion } from "framer-motion"

export default function Explore() {
  return (
    <section id="explorar" className="px-16 py-32 bg-[#050816] overflow-hidden">

      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl mb-20"
      >
        <h2 className="text-6xl font-black mb-6 leading-tight">
          El futuro no está fragmentado.
          <br />
          <span className="bg-gradient-to-r from-violet-400 to-fuchsia-500 bg-clip-text text-transparent">
            Está conectado.
          </span>
        </h2>

        <p className="text-gray-400 text-lg">
          Bienvenido a una nueva forma de interactuar con la tecnología.
          Un solo ecosistema donde todo funciona como uno.
        </p>
      </motion.div>

      {/* PROBLEMA VS SOLUCIÓN */}
      <div className="grid lg:grid-cols-2 gap-10 mb-28">

        {/* PROBLEMA */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="p-10 rounded-3xl bg-red-900/10 border border-red-500/20 backdrop-blur-md"
        >
          <h3 className="text-2xl font-bold text-red-400 mb-6">
            El mundo actual
          </h3>

          <ul className="space-y-4 text-gray-400">
            <li>• 10+ apps para diferentes cosas</li>
            <li>• Pérdida de tiempo constante</li>
            <li>• Sistemas desconectados</li>
            <li>• Experiencia fragmentada</li>
          </ul>
        </motion.div>

        {/* SOLUCIÓN */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="p-10 rounded-3xl bg-violet-900/20 border border-violet-500/30 backdrop-blur-md shadow-[0_0_40px_rgba(124,58,237,0.3)]"
        >
          <h3 className="text-2xl font-bold text-violet-400 mb-6">
            THE OASIS
          </h3>

          <ul className="space-y-4 text-gray-300">
            <li>• Todo en un solo ecosistema</li>
            <li>• IA integrada (Jarvis)</li>
            <li>• Comunicación, educación y entretenimiento unidos</li>
            <li>• Experiencia fluida y conectada</li>
          </ul>
        </motion.div>

      </div>

      {/* BENEFICIOS CON HOVER */}
      <div className="grid md:grid-cols-3 gap-8 mb-28">

        {[
          {
            title: "Centralización total",
            desc: "Olvídate de saltar entre aplicaciones."
          },
          {
            title: "Inteligencia integrada",
            desc: "Jarvis optimiza tu experiencia."
          },
          {
            title: "Escalable",
            desc: "Desde entretenimiento hasta negocio."
          }
        ].map((item, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            className="p-8 rounded-3xl bg-slate-900/60 border border-violet-500/20 hover:border-violet-500/50 transition backdrop-blur-md hover:shadow-[0_0_30px_rgba(124,58,237,0.3)]"
          >
            <h4 className="text-xl font-semibold mb-3">{item.title}</h4>
            <p className="text-gray-400">{item.desc}</p>
          </motion.div>
        ))}

      </div>

      {/* CTA FINAL */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <h3 className="text-4xl font-bold mb-6">
          Empieza a vivir el futuro hoy
        </h3>

        <button className="px-10 py-4 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-500 hover:scale-105 transition shadow-lg shadow-violet-500/30">
          Crear cuenta gratis
        </button>
      </motion.div>

    </section>
  )
}