const express = require("express")
const router = express.Router()

const auth = require("../middlewares/auth.middleware")

const {
  getCourses,
  createCourse,
  enrollCourse
} = require("../controllers/courses.controller")

// públicos
router.get("/", getCourses)

// crear curso (teacher/admin)
router.post("/", auth, (req, res, next) => {
  if (
    req.user.role !== "teacher" &&
    req.user.role !== "admin" &&
    req.user.role !== "superadmin"
  ) {
    return res.status(403).json({ message: "Solo profesores o admin" })
  }
  next()
}, createCourse)

// inscribirse
router.post("/enroll", auth, enrollCourse)

module.exports = router