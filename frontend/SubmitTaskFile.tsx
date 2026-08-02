"use client"

import { useState } from "react"

export default function SubmitTaskFile({ taskId }: any) {
  const [file, setFile] = useState<any>(null)

  const handleUpload = async () => {
    const token = localStorage.getItem("token")

    const formData = new FormData()
    formData.append("file", file)
    formData.append("task_id", taskId)

    await fetch("http://localhost:4000/api/files", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`
      },
      body: formData
    })

    alert("Archivo subido ✅")
  }

  return (
    <div className="mt-3">
      <input
        type="file"
        onChange={(e: any) => setFile(e.target.files[0])}
      />

      <button
        onClick={handleUpload}
        className="bg-green-600 px-4 py-1 rounded mt-2"
      >
        Subir archivo
      </button>
    </div>
  )
}