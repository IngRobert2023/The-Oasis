const express = require("express")
const router = express.Router()

const auth = require("../middlewares/auth.middleware")
const admin = require("../middlewares/admin.middleware")

const {
  getGames,
  getGameById,
  createGame,
  deleteGame
} = require("../controllers/games.controller")

// 🔍 Públicos
router.get("/", getGames)
router.get("/:id", getGameById)

// 🔒 Solo ADMIN
router.post("/", auth, admin, createGame)
router.delete("/:id", auth, admin, deleteGame)

module.exports = router