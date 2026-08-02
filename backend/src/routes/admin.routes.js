const express = require("express")
const router = express.Router()

const db = require("../config/db")
const auth = require("../middlewares/auth.middleware")
const role = require("../middlewares/role.middleware")

// 🔥 SOLO SUPERADMIN
router.put("/set-role", auth, role(["superadmin"]), async (req, res) => {
  try {
    const { userId, newRole } = req.body

    // ❌ evitar crear otro superadmin
    if (newRole === "superadmin") {
      return res.status(403).json({
        message: "No puedes crear otro superadmin"
      })
    }

    await db.query(
      "UPDATE users SET role = $1 WHERE id = $2",
      [newRole, userId]
    )

    res.json({ message: "Rol actualizado" })

  } catch (error) {
    console.error(error)
    res.status(500).json({ message: "Error actualizando rol" })
  }
})

module.exports = router