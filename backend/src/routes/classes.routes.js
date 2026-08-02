const express = require("express")
const router = express.Router()
const auth = require("../middlewares/auth.middleware")

const { createClass } = require("../controllers/classes.controller")

router.post("/", auth, createClass)

module.exports = router