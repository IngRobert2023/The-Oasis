const express = require("express")
const router = express.Router()
const auth = require("../middlewares/auth.middleware")

const {
  saveScore,
  getRanking
} = require("../controllers/ranking.controller")

router.post("/", auth, saveScore)
router.get("/:game_id", getRanking)

module.exports = router