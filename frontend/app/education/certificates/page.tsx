"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

export default function CertificatesPage() {
  const [certs, setCerts] = useState<any[]>([])
  const router = useRouter()

  const fetchCerts = async () => {
    const token = localStorage.getItem("token")

    const res = await fetch("http://localhost:4000/api/certificates", {
      headers: { Authorization: `Bearer ${token}` }
    })

    const data = await res.json()
    setCerts(data)
  }

  useEffect(() => {
    fetchCerts()
  }, [])

  return (
    <div className="p-10 text-white min-h-screen bg-[#050816]">

      <h1 className="text-4xl mb-10">🎓 Mis Certificados</h1>

      {certs.length === 0 && (
        <p className="text-gray-400">Aún no tienes certificados.</p>
      )}

      <div className="grid md:grid-cols-2 gap-6">

        {certs.map(c => (
          <div
            key={c.id}
            className="bg-slate-900 p-6 rounded-xl border border-violet-500/20"
          >
            <h2 className="text-lg font-bold">{c.course_title}</h2>

            <p className="text-gray-400 text-sm mt-2">
              Emitido: {new Date(c.issued_at).toLocaleDateString()}
            </p>

            <button
              onClick={() => router.push(`/education/certificates/${c.id}`)}
              className="mt-4 bg-violet-600 px-4 py-2 rounded hover:bg-violet-700"
            >
              Ver certificado
            </button>
          </div>
        ))}

      </div>

    </div>
  )
}