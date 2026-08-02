let users = {}

module.exports = (server) => {
  const io = require("socket.io")(server, {
    cors: { origin: "*" }
  })

  io.on("connection", socket => {

    console.log("🟢 Usuario conectado:", socket.id)

    socket.on("join-room", room => {
      socket.join(room)
      users[socket.id] = room

      socket.to(room).emit("user-joined", socket.id)
    })

    socket.on("offer", data => {
      socket.to(data.to).emit("offer", data)
    })

    socket.on("answer", data => {
      socket.to(data.to).emit("answer", data)
    })

    socket.on("ice-candidate", data => {
      socket.to(data.to).emit("ice-candidate", data)
    })

    socket.on("disconnect", () => {
      const room = users[socket.id]
      socket.to(room).emit("user-left", socket.id)
      delete users[socket.id]
    })

  })
}