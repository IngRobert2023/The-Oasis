"use client"

export default function Hero() {
  return (
    <section id="inicio" className="relative h-screen w-full overflow-hidden">

      {/* Background */}
      <img
        src="/images/hero-bg.png"
        alt="Oasis Background"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Dark overlay izquierda */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#050816]/95 via-[#050816]/60 to-transparent" />

      {/* CONTENIDO */}
      <div className="relative z-10 h-full flex items-center px-16">

        <div className="max-w-xl">

          <p className="text-gray-400 tracking-widest mb-3 text-sm">
            BIENVENIDO A
          </p>

          <h1 className="text-7xl font-black leading-none">
            THE{" "}
            <span className="bg-gradient-to-r from-violet-400 to-fuchsia-500 bg-clip-text text-transparent">
              OASIS
            </span>
          </h1>

          <p className="text-gray-300 text-xl mt-6">
            Un mundo. Infinitas posibilidades.
          </p>

          <p className="text-gray-500 mt-2">
            Todo lo que necesitas, en un solo lugar.
          </p>

          {/* BOTONES */}
          <div className="flex gap-4 mt-8">

            <button className="px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-500 hover:scale-105 transition">
              Explorar ahora
            </button>

            <button className="px-6 py-3 rounded-xl border border-violet-500/40 hover:bg-white/5 transition">
              Ver tráiler
            </button>

          </div>

        </div>
      </div>
    </section>
  )
}