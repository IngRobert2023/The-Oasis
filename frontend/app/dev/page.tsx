"use client"

export default function DevPage() {
  return (
    <div className="min-h-screen bg-[#050816] text-white p-10">

      <h1 className="text-4xl font-bold mb-4">👨‍💻 Developer Hub</h1>

      <p className="text-gray-400 mb-10">
        Crea, colabora y despliega proyectos dentro de OASIS.
      </p>

      <div className="grid md:grid-cols-3 gap-6">

        <div className="p-6 rounded-2xl bg-slate-900 border border-violet-500/20">
          🧠 IDE Online
        </div>

        <div className="p-6 rounded-2xl bg-slate-900 border border-violet-500/20">
          📦 Repositorios
        </div>

        <div className="p-6 rounded-2xl bg-slate-900 border border-violet-500/20">
          🤝 Colaboración
        </div>

      </div>

    </div>
  )
}