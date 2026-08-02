"use client"

export default function Upgrade() {
  return (
    <div className="h-screen flex flex-col items-center justify-center bg-[#050816] text-white text-center px-6">

      <h1 className="text-4xl font-bold mb-4">
        Hazte PRO
      </h1>

      <p className="text-gray-400 mb-6 max-w-md">
        Accede a todos los módulos de OASIS sin límites.
      </p>

      <button className="px-8 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-500">
        Comprar membresía
      </button>

    </div>
  )
}