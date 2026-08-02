import { Shield, Globe, Users, LayoutGrid } from "lucide-react"

export default function Benefits() {
  const items = [
    {
      icon: <LayoutGrid size={26} />,
      title: "Todo en uno",
      desc: "Todos los servicios que necesitas en un solo ecosistema."
    },
    {
      icon: <Shield size={26} />,
      title: "Seguro y privado",
      desc: "Tu seguridad es nuestra prioridad."
    },
    {
      icon: <Users size={26} />,
      title: "Para todos",
      desc: "Un espacio creado para cada persona."
    },
    {
      icon: <Globe size={26} />,
      title: "Sin límites",
      desc: "Accede desde cualquier lugar del mundo."
    }
  ]

  return (
    <section className="px-6 md:px-16 py-14 bg-[#050816]">

      <div className="rounded-2xl border border-violet-500/20 bg-gradient-to-r from-[#0b0f2a] to-[#1a0f3a] px-6 md:px-10 py-8">

        <div className="flex flex-col md:flex-row items-center justify-between gap-8">

          {items.map((item, i) => (
            <div key={i} className="flex items-center gap-6 w-full">

              {/* 🔥 LÍNEA DIVISORIA */}
              {i !== 0 && (
                <div className="hidden md:block w-[1px] h-14 bg-white/20" />
              )}

              {/* CONTENIDO */}
              <div className="flex items-start gap-4 group cursor-pointer transition hover:scale-[1.03]">

                {/* ICONO */}
                <div className="text-violet-400 transition group-hover:text-white">
                  {item.icon}
                </div>

                {/* TEXTO */}
                <div>
                  <p className="font-semibold text-white mb-1">
                    {item.title}
                  </p>
                  <p className="text-sm text-gray-400 leading-tight group-hover:text-gray-200">
                    {item.desc}
                  </p>
                </div>

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  )
}