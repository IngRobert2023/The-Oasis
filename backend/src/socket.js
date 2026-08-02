const users = {} // socketId -> roomId

module.exports = (server) => {

  const io = require("socket.io")(server, {
    cors: { origin: "*" }
  })

  io.on("connection", (socket) => {

    console.log("🟢 Usuario conectado:", socket.id)

    // =========================
    // 🔥 UNIRSE A SALA
    // =========================
    socket.on("join-room", (roomId) => {

      socket.join(roomId)
      users[socket.id] = roomId

      console.log(`👤 ${socket.id} entró a sala ${roomId}`)

      // 🔥 avisar a otros
      socket.to(roomId).emit("user-joined", socket.id)

      // 🔥 enviar lista de usuarios
      const clients = Array.from(io.sockets.adapter.rooms.get(roomId) || [])
      io.to(roomId).emit("participants", clients)
    })

    // =========================
    // 🔥 WEBRTC SIGNALING
    // =========================

    socket.on("offer", ({ offer, to, roomId }) => {
      io.to(to).emit("offer", {
        offer,
        from: socket.id
      })
    })

    socket.on("mute-all", (roomId) => {
        socket.to(roomId).emit("force-mute")
    })

    socket.on("answer", ({ answer, to }) => {
      io.to(to).emit("answer", {
        answer,
        from: socket.id
      })
    })

    socket.on("ice-candidate", ({ candidate, to }) => {
      io.to(to).emit("ice-candidate", {
        candidate,
        from: socket.id
      })
    })

    // =========================
    // 💬 CHAT
    // =========================
    socket.on("chat-message", ({ roomId, message }) => {
      io.to(roomId).emit("chat-message", {
        user: socket.id,
        message
      })
    })

    // =========================
    // ✋ LEVANTAR MANO
    // =========================
    socket.on("raise-hand", (roomId) => {
      io.to(roomId).emit("user-raised-hand", socket.id)
    })

    // =========================
    // 🔴 SALIR
    // =========================
    socket.on("disconnect", () => {

      const roomId = users[socket.id]

      if (roomId) {
        socket.to(roomId).emit("user-left", socket.id)

        const clients = Array.from(io.sockets.adapter.rooms.get(roomId) || [])
        io.to(roomId).emit("participants", clients)
      }

      delete users[socket.id]

      console.log("🔴 Usuario desconectado:", socket.id)
    })

  })

}