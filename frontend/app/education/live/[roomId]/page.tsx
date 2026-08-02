"use client"

import {
  LiveKitRoom,
  VideoConference,
  RoomAudioRenderer
} from "@livekit/components-react"

import "@livekit/components-styles"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"

export default function LiveClassPage() {

  const { roomId } = useParams() as any
  const router = useRouter()

  const [token, setToken] = useState("")
  const [username, setUsername] = useState("")
  const [copied, setCopied] = useState(false)

  useEffect(() => {

    const stored = localStorage.getItem("user")

    let userName = "Invitado"

    if (stored) {
      const user = JSON.parse(stored)
      userName = user.name || user.username || "Usuario"
    }

    setUsername(userName)

    generateToken(userName)

  }, [])

  const generateToken = async (userName: string) => {

    try {

      const res = await fetch(
        "http://localhost:4000/api/live/token",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            roomName: roomId,
            username: userName
          })
        }
      )

      const data = await res.json()

      setToken(data.token)

    } catch (err) {
      console.error(err)
      alert("Error conectando con LiveKit")
    }
  }

  const roomLink =
    `${window.location.origin}/education/live/${roomId}`

  const copyLink = async () => {

    await navigator.clipboard.writeText(roomLink)

    setCopied(true)

    setTimeout(() => {
      setCopied(false)
    }, 2000)
  }

  if (!token) {
    return (
      <div className="min-h-screen bg-[#050816] text-white flex items-center justify-center">
        <div className="text-center">

          <div className="text-2xl mb-4">
            Conectando a la clase...
          </div>

          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-violet-500 mx-auto" />

        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#050816] text-white">

      {/* HEADER */}
      <div className="border-b border-violet-500/20 p-5 flex justify-between items-center bg-slate-950">

        <div>
          <h1 className="text-3xl font-bold">
            📺 Clase en vivo
          </h1>

          <p className="text-gray-400 text-sm">
            Sala: {roomId}
          </p>
        </div>

        <div className="flex gap-3">

          <input
            readOnly
            value={roomLink}
            className="bg-slate-900 border border-violet-500/20 px-4 py-2 rounded-lg w-[380px]"
          />

          <button
            onClick={copyLink}
            className="bg-violet-600 hover:bg-violet-700 px-5 py-2 rounded-xl transition"
          >
            {copied ? "✅ Copiado" : "📎 Copiar link"}
          </button>

          <button
            onClick={() => router.push("/education")}
            className="bg-red-600 hover:bg-red-700 px-5 py-2 rounded-xl"
          >
            ❌ Salir
          </button>

        </div>

      </div>

      {/* VIDEOLLAMADA */}
      <div className="h-[calc(100vh-90px)]">

        <LiveKitRoom
          video={true}
          audio={true}
          token={token}
          serverUrl="ws://localhost:7880"
          connect={true}
          data-lk-theme="default"
          className="h-full"
        >

          <VideoConference />

          <RoomAudioRenderer />

        </LiveKitRoom>

      </div>

    </div>
  )
}