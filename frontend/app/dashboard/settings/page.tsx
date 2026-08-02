"use client"

export default function SettingsPage() {
  return (
    <div className="min-h-screen bg-[#050816] text-white p-10">

      <h1 className="text-3xl font-bold mb-10">
        Configuración ⚙️
      </h1>

      <div className="grid md:grid-cols-2 gap-6">

        {/* GENERAL */}
        <div className="bg-slate-900 p-6 rounded-2xl border border-white/10">
          <h2 className="font-semibold mb-4">Preferencias</h2>

          <p className="text-sm text-gray-400">
            Próximamente: idioma, tema, notificaciones.
          </p>
        </div>

        {/* SEGURIDAD */}
        <div className="bg-slate-900 p-6 rounded-2xl border border-white/10">
          <h2 className="font-semibold mb-4">Seguridad</h2>

          <p className="text-sm text-gray-400">
            Cambio de contraseña, sesiones activas, autenticación 2FA.
          </p>
        </div>

        {/* PLAN */}
        <div className="bg-slate-900 p-6 rounded-2xl border border-white/10">
          <h2 className="font-semibold mb-4">Plan</h2>

          <p className="text-sm text-gray-400 mb-4">
            Gestiona tu suscripción PRO.
          </p>

          <button className="px-4 py-2 bg-violet-600 rounded">
            Administrar plan
          </button>
        </div>

      </div>

    </div>
  )
}