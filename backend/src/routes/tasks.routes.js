const express = require("express")
const router = express.Router()

const auth = require("../middlewares/auth.middleware")

const {
  getTasks,
  createTask,
  submitTask
} = require("../controllers/tasks.controller")

// obtener tareas
router.get("/", getTasks)

// crear tarea (solo profesor/admin)
router.post("/", auth, (req, res, next) => {
  if (
    req.user.role !== "teacher" &&
    req.user.role !== "admin" &&
    req.user.role !== "superadmin"
  ) {
    return res.status(403).json({ message: "Solo profesores" })
  }
  next()
}, createTask)

// enviar tarea
router.post("/submit", auth, submitTask)

module.exports = router