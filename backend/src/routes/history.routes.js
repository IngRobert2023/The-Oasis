const express = require("express")
const router = express.Router()
const auth = require("../middlewares/auth.middleware")

const {
  saveHistory,
  getHistory
} = require("../controllers/history.controller")

router.post("/", auth, saveHistory)
router.get("/", auth, getHistory)

module.exports = router