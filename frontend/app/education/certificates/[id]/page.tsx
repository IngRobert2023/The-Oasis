"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"

export default function CertificateView() {
  const { id } = useParams()
  const [cert, setCert] = useState<any>(null)

  useEffect(() => {
    const token = localStorage.getItem("token")

    fetch(`http://localhost:4000/api/certificates/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(setCert)
  }, [id])

  if (!cert) return <p className="text-white p-10">Cargando...</p>

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#050816] text-white p-10">

      <div className="bg-white text-black p-10 rounded-xl w-[800px] text-center shadow-lg">

        <h1 className="text-3xl font-bold mb-6">
          Certificado de Finalización
        </h1>

        <p className="mb-6">Se certifica que</p>

        <h2 className="text-2xl font-bold mb-6">
          {cert.student_name}
        </h2>

        <p className="mb-6">ha completado satisfactoriamente el curso</p>

        <h3 className="text-xl font-semibold mb-6">
          {cert.course_title}
        </h3>

        <p className="text-sm">
          Fecha: {new Date(cert.issued_at).toLocaleDateString()}
        </p>

        <button
          onClick={() => window.print()}
          className="mt-6 bg-black text-white px-4 py-2 rounded"
        >
          Descargar / Imprimir
        </button>

      </div>

    </div>
  )
}