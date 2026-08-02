"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

export default function EducationPage() {
  const [user, setUser] = useState<any>(null)

  const router = useRouter()

  useEffect(() => {
    const stored = localStorage.getItem("user")
    if (stored) {
      setUser(JSON.parse(stored))
    }
  }, [])

  const role = user?.role || "student"

  return (
    <div className="min-h-screen bg-[#050816] text-white p-10">

      {/* HEADER */}
      <h1 className="text-4xl font-bold mb-4">
        📚 OASIS Education
      </h1>

      <p className="text-gray-400 mb-10">
        Plataforma educativa avanzada: aprende, enseña y certifica conocimiento.
      </p>

      {/* 🔥 DASHBOARD SEGÚN ROL */}
      {role === "teacher" && (
        <div className="mb-10 p-6 bg-violet-900/20 border border-violet-500/20 rounded-xl flex justify-between items-center">
          <div>
            <h2 className="text-xl font-semibold">Panel Profesor 👨‍🏫</h2>
            <p className="text-gray-400 text-sm">
              Gestiona cursos, clases y estudiantes
            </p>
          </div>

          <button
            onClick={() => router.push("/education/teacher")}
            className="px-5 py-2 bg-gradient-to-r from-violet-600 to-fuchsia-500 rounded-lg"
          >
            Ir al panel
          </button>
        </div>
      )}

      {role === "student" && (
        <div className="mb-10 p-6 bg-blue-900/20 border border-blue-500/20 rounded-xl">
          🎓 Estás en modo estudiante — puedes inscribirte a cursos
        </div>
      )}

      {/* 🔥 MÓDULOS PRINCIPALES */}
      <div className="grid md:grid-cols-3 gap-6">

        <Card
          title="Cursos"
          desc="Explora y accede a cursos"
          icon="🎓"
          onClick={() => router.push("/education/courses")}
        />

        <Card
          title="Clases"
          desc="Accede a clases en vivo o grabadas"
          icon="📺"
          onClick={() => router.push("/education/classes")}
        />

        <Card
          title="Tareas"
          desc="Entrega actividades y recibe calificaciones"
          icon="📝"
          onClick={() => router.push("/education/tasks")}
        />

        <Card
          title="Calendario"
          desc="Fechas de clases y eventos"
          icon="📅"
          onClick={() => router.push("/education/calendar")}
        />

        <Card
          title="Certificados"
          desc="Obtén certificados por cursos"
          icon="📄"
          onClick={() => router.push("/education/certificates")}
        />

        <Card
          title="Profesores"
          desc="Conoce instructores"
          icon="👨‍🏫"
          onClick={() => router.push("/education/teachers")}
        />

      </div>

    </div>
  )
}

function Card({ title, desc, icon, onClick }: any) {
  return (
    <div
      onClick={onClick}
      className="p-6 rounded-2xl bg-slate-900 border border-violet-500/20 hover:border-violet-500/40 cursor-pointer transition"
    >
      <div className="text-3xl mb-3">{icon}</div>
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="text-sm text-gray-400">{desc}</p>
    </div>
  )
}