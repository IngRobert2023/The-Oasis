const express = require("express")
const router = express.Router()

const {
  register,
  login
} = require("../controllers/auth.controller")

const authMiddleware = require("../middlewares/auth.middleware")
const db = require("../config/db") // 🔥 FALTABA ESTO

// públicas
router.post("/register", register)
router.post("/login", login)

// protegida
router.get("/profile", authMiddleware, (req, res) => {
  res.json({
    message: "Usuario autenticado",
    user: req.user
  })
})

// 🔥 PERFIL REAL
router.get("/me", authMiddleware, async (req, res) => {
  try {
    const user = await db.query(
      "SELECT id, name, email, role, alias, avatar, is_pro FROM users WHERE id = $1",
      [req.user.id]
    )

    res.json(user.rows[0])
    
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: "Error obteniendo perfil" })
  }
})

// 🔥 ACTUALIZAR PERFIL
router.put("/update", authMiddleware, async (req, res) => {
  try {
    const { name, alias, avatar } = req.body

    await db.query(
      "UPDATE users SET name=$1, alias=$2, avatar=$3 WHERE id=$4",
      [name, alias, avatar, req.user.id]
    )

    res.json({ message: "Perfil actualizado" })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: "Error actualizando perfil" })
  }
})

module.exports = router