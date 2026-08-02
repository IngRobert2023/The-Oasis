"use client"

import { useEffect, useState } from "react"

export default function CoursesPage() {
  const [courses, setCourses] = useState<any[]>([])
  const [user, setUser] = useState<any>(null)

  const fetchCourses = async () => {
    const res = await fetch("http://localhost:4000/api/courses")
    const data = await res.json()
    setCourses(data)
  }

  useEffect(() => {
    fetchCourses()

    const stored = localStorage.getItem("user")
    if (stored) setUser(JSON.parse(stored))
  }, [])

  const isTeacher =
    user?.role === "teacher" ||
    user?.role === "admin" ||
    user?.role === "superadmin"

  const handleEnroll = async (id: number) => {
    const token = localStorage.getItem("token")

    await fetch("http://localhost:4000/api/courses/enroll", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ course_id: id })
    })

    alert("Inscrito correctamente 🎓")
  }

  return (
    <div className="p-10 text-white min-h-screen bg-[#050816]">

      <h1 className="text-4xl mb-10">🎓 Cursos</h1>

      {isTeacher && (
        <CreateCourse onCreated={fetchCourses} />
      )}

      <div className="grid md:grid-cols-3 gap-6">

        {courses.map(c => (
          <div key={c.id} className="bg-slate-900 p-5 rounded-xl">

            <h2 className="font-bold">{c.title}</h2>
            <p className="text-sm text-gray-400">{c.description}</p>
            <p className="text-xs text-violet-400 mt-2">
              Profesor: {c.teacher_name}
            </p>

            {!isTeacher && (
              <button
                onClick={() => handleEnroll(c.id)}
                className="mt-4 bg-green-600 px-4 py-2 rounded"
              >
                Inscribirme
              </button>
            )}

          </div>
        ))}

      </div>

    </div>
  )
}

// 🔥 CREAR CURSO
function CreateCourse({ onCreated }: any) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    thumbnail: ""
  })

  const handleCreate = async () => {
    const token = localStorage.getItem("token")

    await fetch("http://localhost:4000/api/courses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(form)
    })

    onCreated()
  }

  return (
    <div className="mb-10 p-6 bg-violet-900/20 rounded-xl">

      <h2 className="mb-4">Crear curso</h2>

      <input
        placeholder="Título"
        onChange={e => setForm({ ...form, title: e.target.value })}
        className="block mb-2 p-2 w-full bg-black"
      />

      <input
        placeholder="Descripción"
        onChange={e => setForm({ ...form, description: e.target.value })}
        className="block mb-2 p-2 w-full bg-black"
      />

      <button
        onClick={handleCreate}
        className="bg-violet-600 px-4 py-2 rounded"
      >
        Crear curso
      </button>

    </div>
  )
}