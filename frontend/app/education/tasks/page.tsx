"use client"

import { useEffect, useState } from "react"

export default function TasksPage() {
  const [tasks, setTasks] = useState<any[]>([])
  const [user, setUser] = useState<any>(null)
  const [courseId, setCourseId] = useState(1)

  useEffect(() => {
    fetchTasks()

    const stored = localStorage.getItem("user")
    if (stored) setUser(JSON.parse(stored))
  }, [])

  const fetchTasks = async () => {
    const res = await fetch(`http://localhost:4000/api/tasks?course_id=${courseId}`)
    const data = await res.json()
    setTasks(data)
  }

  const isTeacher =
    user?.role === "teacher" ||
    user?.role === "admin" ||
    user?.role === "superadmin"

  return (
    <div className="p-10 text-white bg-[#050816] min-h-screen">

      <h1 className="text-4xl mb-6">📝 Tareas</h1>

      {isTeacher && <CreateTask onCreated={fetchTasks} />}

      <div className="space-y-4">

        {tasks.map(task => (
          <div key={task.id} className="p-5 bg-slate-900 rounded-xl">

            <h2 className="font-bold">{task.title}</h2>
            <p className="text-gray-400">{task.description}</p>

            {!isTeacher && (
              <SubmitTask taskId={task.id} />
            )}

          </div>
        ))}

      </div>

    </div>
  )
}

// 🔥 CREAR TAREA
function CreateTask({ onCreated }: any) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    course_id: 1
  })

  const handleCreate = async () => {
    const token = localStorage.getItem("token")

    await fetch("http://localhost:4000/api/tasks", {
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
    <div className="mb-6 p-5 bg-violet-900/20 rounded-xl">

      <h2 className="mb-3">Crear tarea</h2>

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
        Crear tarea
      </button>

    </div>
  )
}

// 📤 ENVIAR TAREA
function SubmitTask({ taskId }: any) {
  const [content, setContent] = useState("")

  const handleSubmit = async () => {
    const token = localStorage.getItem("token")

    await fetch("http://localhost:4000/api/tasks/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        task_id: taskId,
        content
      })
    })

    alert("Tarea enviada ✅")
  }

  return (
    <div className="mt-3">
      <input
        placeholder="Respuesta..."
        onChange={e => setContent(e.target.value)}
        className="p-2 bg-black w-full mb-2"
      />

      <button
        onClick={handleSubmit}
        className="bg-green-600 px-4 py-1 rounded"
      >
        Enviar
      </button>
    </div>
  )
}