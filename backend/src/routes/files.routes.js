const express = require("express")
const router = express.Router()

const multer = require("multer")
const path = require("path")

// 📁 configuración de almacenamiento
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/")
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + "-" + file.originalname
    cb(null, uniqueName)
  }
})

const upload = multer({ storage })

// 🔥 subir archivo
router.post("/", upload.single("file"), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No se subió archivo" })
    }

    res.json({
      message: "Archivo subido correctamente",
      fileUrl: `http://localhost:4000/uploads/${req.file.filename}`
    })

  } catch (error) {
    console.error("Error subiendo archivo:", error)
    res.status(500).json({ message: "Error subiendo archivo" })
  }
})

module.exports = router