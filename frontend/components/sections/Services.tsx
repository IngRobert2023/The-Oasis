"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { useRouter } from "next/navigation"

const services = [
  { img: "/images/videojuegos.png", route: "/games" },
  { img: "/images/ia.png", route: "/ai" },
  { img: "/images/arquitectura.png", route: "/3d" },
  { img: "/images/fotogrametria.png", route: "/scan" },
  { img: "/images/mensajeria.png", route: "/chat" },
  { img: "/images/citas.png", route: "/dating" },
  { img: "/images/educacion.png", route: "/education" },
  { img: "/images/entretenimiento.png", route: "/entertainment" },
  { img: "/images/devhub.png", route: "/dev" },
  { img: "/images/marketplace.png", route: "/market" }
]

export default function Services() {
  const router = useRouter()

  return (
    <section id="servicios" className="bg-[#050816] px-16 py-24 overflow-hidden">

      {/* TITLE */}
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-5xl font-bold mb-14"
      >
        Explora nuestros universos
      </motion.h2>

      {/* GRID */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">

        {services.map((s, i) => (
          <motion.div
            key={i}
            onClick={() => router.push(s.route)}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            whileHover={{ scale: 1.05 }}
            className="relative h-40 rounded-3xl overflow-hidden cursor-pointer group border border-violet-500/20"
          >

            {/* IMAGEN FULL */}
            <Image
              src={s.img}
              alt="service"
              fill
              className="object-cover group-hover:scale-110 transition duration-500"
            />

            {/* OVERLAY (oscurece para estilo premium) */}
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition duration-300" />

            {/* EFECTO BRILLO */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-r from-violet-500/20 to-fuchsia-500/20" />

          </motion.div>
        ))}

      </div>

    </section>
  )
}