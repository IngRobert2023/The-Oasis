const express = require("express")
const router = express.Router()

const auth = require("../middlewares/auth.middleware")
const {
  getEvents,
  createEvent
} = require("../controllers/calendar.controller")

router.get("/", auth, getEvents)
router.post("/", auth, createEvent)

module.exports = router