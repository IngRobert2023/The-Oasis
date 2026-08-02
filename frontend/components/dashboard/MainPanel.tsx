"use client"

export default function MainPanel() {
  return (
    <div className="flex-1 p-8 overflow-y-auto">

      <h2 className="text-2xl font-bold mb-6">
        Bienvenido a OASIS
      </h2>

      {/* CARDS */}
      <div className="grid md:grid-cols-3 gap-6">

        <div className="p-6 rounded-2xl bg-slate-900/60 border border-violet-500/20">
          <h3 className="text-lg font-semibold mb-2">Jarvis IA</h3>
          <p className="text-gray-400 text-sm">
            Asistente activo y listo para ayudarte.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-slate-900/60 border border-violet-500/20">
          <h3 className="text-lg font-semibold mb-2">Wallet</h3>
          <p className="text-gray-400 text-sm">
            Balance: $0.00
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-slate-900/60 border border-violet-500/20">
          <h3 className="text-lg font-semibold mb-2">Actividad</h3>
          <p className="text-gray-400 text-sm">
            Sin actividad reciente.
          </p>
        </div>

      </div>

    </div>
  )
}