"use client"

export default function Topbar() {
  return (
    <div className="h-16 flex items-center justify-between px-6 border-b border-white/10 bg-black/20 backdrop-blur-xl">

      <h1 className="text-lg font-semibold">
        Dashboard
      </h1>

      <div className="flex items-center gap-4">

        <div className="text-gray-400">🔔</div>

        <div className="w-10 h-10 rounded-full bg-violet-500 flex items-center justify-center">
          U
        </div>

      </div>

    </div>
  )
}