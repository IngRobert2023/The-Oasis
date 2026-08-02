"use client"
import ModuleGuard from "@/components/modules/ModuleGuard"

export default function Chat() {
  return (
    <ModuleGuard>
      <div className="min-h-screen bg-[#050816] text-white p-10">
        <h1 className="text-3xl font-bold">💬 Mensajería Global</h1>
      </div>
    </ModuleGuard>
  )
}