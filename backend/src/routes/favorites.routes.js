const express = require("express")
const router = express.Router()
const auth = require("../middlewares/auth.middleware")

const {
  toggleFavorite,
  getFavorites
} = require("../controllers/favorites.controller")

router.post("/", auth, toggleFavorite)
router.get("/", auth, getFavorites)

module.exports = router