"use client"

import { useEffect, useRef, useState } from "react"
import { useParams } from "next/navigation"
import io from "socket.io-client"

const socket = io("http://localhost:4000")

export default function LiveClass() {

  const { roomId } = useParams() as any

  const localVideo = useRef<any>()
  const remoteVideo = useRef<any>()
  const peer = useRef<any>()
  const localStream = useRef<any>()

  const [micOn, setMicOn] = useState(true)
  const [camOn, setCamOn] = useState(true)
  const [messages, setMessages] = useState<any[]>([])
  const [input, setInput] = useState("")
  const [users, setUsers] = useState<string[]>([])
  const [handRaised, setHandRaised] = useState(false)
  const [link, setLink] = useState("")
  const [screenSharing, setScreenSharing] = useState(false)

  useEffect(() => {

    // 🔥 LINK DE INVITACIÓN
    const url = `${window.location.origin}/education/live/${roomId}`
    setLink(url)

    navigator.mediaDevices.getUserMedia({
      video: true,
      audio: true
    }).then(stream => {

      localStream.current = stream
      localVideo.current.srcObject = stream

      peer.current = new RTCPeerConnection()

      stream.getTracks().forEach(track => {
        peer.current.addTrack(track, stream)
      })

      peer.current.ontrack = e => {
        remoteVideo.current.srcObject = e.streams[0]
      }

      peer.current.onicecandidate = e => {
        if (e.candidate) {
          socket.emit("ice-candidate", {
            candidate: e.candidate,
            roomId
          })
        }
      }
    })

    socket.emit("join-room", roomId)

    // 👥 PARTICIPANTES
    socket.on("participants", (data) => {
      setUsers(data)
    })

    socket.on("user-joined", async (id) => {
      const offer = await peer.current.createOffer()
      await peer.current.setLocalDescription(offer)
      socket.emit("offer", { offer, to: id, roomId })
    })

    socket.on("offer", async (data) => {
      await peer.current.setRemoteDescription(data.offer)

      const answer = await peer.current.createAnswer()
      await peer.current.setLocalDescription(answer)

      socket.emit("answer", { answer, to: data.from })
    })

    socket.on("answer", async (data) => {
      await peer.current.setRemoteDescription(data.answer)
    })

    socket.on("ice-candidate", async (data) => {
      if (data.candidate) {
        await peer.current.addIceCandidate(data.candidate)
      }
    })

    // 💬 CHAT
    socket.on("chat-message", (msg) => {
      setMessages(prev => [...prev, msg])
    })

  }, [])

  // 🔗 COPIAR LINK
  const copyLink = () => {
    navigator.clipboard.writeText(link)
    alert("✅ Link copiado")
  }

  // 🎤 MICRO
  const toggleMic = () => {
    localStream.current.getAudioTracks().forEach(track => {
      track.enabled = !track.enabled
    })
    setMicOn(!micOn)
  }

  // 📷 CAMARA
  const toggleCam = () => {
    localStream.current.getVideoTracks().forEach(track => {
      track.enabled = !track.enabled
    })
    setCamOn(!camOn)
  }

  // 🖥️ COMPARTIR PANTALLA
  const shareScreen = async () => {
    const screen = await navigator.mediaDevices.getDisplayMedia({ video: true })
    const track = screen.getTracks()[0]

    const sender = peer.current.getSenders().find(s => s.track.kind === "video")
    if (sender) sender.replaceTrack(track)

    setScreenSharing(true)
  }

  // ❌ SALIR
  const hangUp = () => {
    localStream.current.getTracks().forEach((t: any) => t.stop())
    window.location.href = "/education"
  }

  // 💬 MENSAJE
  const sendMessage = () => {
    if (!input) return

    const msg = { text: input, user: "Tú" }

    socket.emit("chat-message", {
      roomId,
      message: input
    })

    setMessages(prev => [...prev, msg])
    setInput("")
  }

  // ✋ MANO
  const toggleHand = () => {
    setHandRaised(!handRaised)
    socket.emit("raise-hand", roomId)
  }

  return (
    <div className="min-h-screen bg-[#050816] text-white flex">

      {/* VIDEO */}
      <div className="flex-1 p-6">

        <h1 className="text-2xl mb-4">📺 Clase en vivo</h1>

        {/* 🔥 LINK */}
        <div className="mb-4 flex gap-2">
          <input value={link} readOnly className="flex-1 bg-gray-900 p-2 rounded"/>
          <button onClick={copyLink} className="bg-violet-600 px-4 rounded">
            Copiar
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <video ref={localVideo} autoPlay muted className="rounded-xl"/>
          <video ref={remoteVideo} autoPlay className="rounded-xl"/>
        </div>

        {/* CONTROLES */}
        <div className="flex gap-4 mt-6">

          <button onClick={toggleMic} className="bg-gray-800 px-4 py-2 rounded">
            {micOn ? "🎤 ON" : "🔇 OFF"}
          </button>

          <button onClick={toggleCam} className="bg-gray-800 px-4 py-2 rounded">
            {camOn ? "📷 ON" : "🚫 OFF"}
          </button>

          <button onClick={shareScreen} className="bg-blue-600 px-4 py-2 rounded">
            🖥️ Compartir
          </button>

          <button onClick={toggleHand} className="bg-yellow-600 px-4 py-2 rounded">
            ✋ Mano
          </button>

          <button onClick={hangUp} className="bg-red-600 px-4 py-2 rounded">
            ❌ Salir
          </button>

        </div>

      </div>

      {/* CHAT */}
      <div className="w-80 bg-black/40 p-4 border-l">

        <h2>👥 Participantes</h2>
        {users.map((u, i) => <div key={i}>{u}</div>)}

        <h2 className="mt-4">💬 Chat</h2>

        <div className="h-40 overflow-y-auto">
          {messages.map((m, i) => (
            <div key={i}>
              <b>{m.user}:</b> {m.text}
            </div>
          ))}
        </div>

        <div className="flex mt-2">
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            className="flex-1 bg-gray-900 p-2"
          />
          <button onClick={sendMessage} className="bg-violet-600 px-3">
            ➤
          </button>
        </div>

      </div>

    </div>
  )
}