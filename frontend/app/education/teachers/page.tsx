"use client"

import { useEffect, useState } from "react"

export default function TeacherDashboard() {
  const [data, setData] = useState<any>(null)

  useEffect(() => {
    const token = localStorage.getItem("token")

    fetch("http://localhost:4000/api/teacher/dashboard", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then(res => res.json())
      .then(setData)
  }, [])

  if (!data) return <p className="text-white">Cargando...</p>

  return (
    <div className="p-10 text-white bg-[#050816] min-h-screen">

      <h1 className="text-3xl mb-6">📊 Dashboard Profesor</h1>

      <div className="grid md:grid-cols-3 gap-6">

        <Card title="Cursos" value={data.courses.length} />
        <Card title="Estudiantes" value={data.total_students} />
        <Card title="Tareas" value={data.total_tasks} />

      </div>

    </div>
  )
}

function Card({ title, value }: any) {
  return (
    <div className="p-6 bg-slate-900 rounded-xl">
      <p className="text-gray-400">{title}</p>
      <h2 className="text-2xl">{value}</h2>
    </div>
  )
}