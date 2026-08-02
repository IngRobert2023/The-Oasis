const express = require("express")
const router = express.Router()

const auth = require("../middlewares/auth.middleware")

const {
  getTeacherDashboard
} = require("../controllers/teacher.controller")

router.get("/dashboard", auth, getTeacherDashboard)

module.exports = router