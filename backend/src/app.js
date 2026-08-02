require("dotenv").config()
const express = require("express")
const cors = require("cors")

// 🔥 ROUTES
const authRoutes = require("./routes/auth.routes")
const paymentRoutes = require("./routes/payment.routes")
const gamesRoutes = require("./routes/games.routes")
const historyRoutes = require("./routes/history.routes")
const favoritesRoutes = require("./routes/favorites.routes")
const rankingRoutes = require("./routes/ranking.routes")
const adminRoutes = require("./routes/admin.routes")
const coursesRoutes = require("./routes/courses.routes")
const tasksRoutes = require("./routes/tasks.routes")
const teacherRoutes = require("./routes/teacher.routes")
const certificatesRoutes = require("./routes/certificates.routes")
const filesRoutes = require("./routes/files.routes") // 🔥 NUEVO
const liveRoutes = require("./routes/live.routes")

const http = require("http")
const initSocket = require("./socket")

// 🔥 1. CREAR APP
const app = express()

// 🔥 2. CREAR SERVER CON SOCKETS
const server = http.createServer(app)

// 🔥 3. INICIALIZAR SOCKET.IO
initSocket(server)

// 🔥 4. WEBHOOK (DEBE IR ANTES DE JSON)
app.use("/api/payment/webhook", express.raw({ type: "application/json" }))

// 🔥 5. MIDDLEWARES
app.use(cors())
app.use(express.json())

// 🔥 6. SERVIR ARCHIVOS (IMPORTANTE)
app.use("/uploads", express.static("uploads"))

// 🔥 7. RUTAS
app.use("/api/auth", authRoutes)
app.use("/api/payment", paymentRoutes)

app.use("/api/games", gamesRoutes)
app.use("/api/history", historyRoutes)
app.use("/api/favorites", favoritesRoutes)
app.use("/api/ranking", rankingRoutes)

app.use("/api/admin", adminRoutes)

app.use("/api/courses", coursesRoutes)
app.use("/api/tasks", tasksRoutes)
app.use("/api/teacher", teacherRoutes)
app.use("/api/certificates", certificatesRoutes)

app.use("/api/files", filesRoutes) // 🔥 NUEVO
app.use("/api/live", liveRoutes)

// 🔥 TEST
app.get("/", (req, res) => {
  res.send("OASIS Backend funcionando 🚀")
})

// 🚀 USAR SOLO server.listen
const PORT = process.env.PORT || 4000

server.listen(PORT, () => {
  console.log(`🚀 Servidor + sockets corriendo en puerto ${PORT}`)
})