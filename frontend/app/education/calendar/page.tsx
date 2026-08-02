"use client"

import { useEffect, useState } from "react"

export default function CalendarPage() {
  const [events, setEvents] = useState<any[]>([])
  const [title, setTitle] = useState("")

  const fetchEvents = async () => {
    const token = localStorage.getItem("token")

    const res = await fetch("http://localhost:4000/api/calendar", {
      headers: { Authorization: `Bearer ${token}` }
    })

    const data = await res.json()
    setEvents(data)
  }

  useEffect(() => {
    fetchEvents()
  }, [])

  const createEvent = async () => {
    const token = localStorage.getItem("token")

    await fetch("http://localhost:4000/api/calendar", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        title,
        date: new Date()
      })
    })

    fetchEvents()
  }

  return (
    <div className="p-10 text-white">

      <h1 className="text-3xl mb-4">📅 Calendario</h1>

      <input
        onChange={e => setTitle(e.target.value)}
        className="bg-black p-2 mb-3"
      />

      <button onClick={createEvent} className="bg-violet-600 px-3 py-1">
        Crear evento
      </button>

      {events.map(e => (
        <div key={e.id}>{e.title}</div>
      ))}

    </div>
  )
}