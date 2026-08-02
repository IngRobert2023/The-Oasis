const express = require("express")
const router = express.Router()

const auth = require("../middlewares/auth.middleware")

const {
  getMyCertificates,
  getCertificateById,
  issueCertificate,
  deleteCertificate
} = require("../controllers/certificates.controller")

// 🔍 Mis certificados (usuario autenticado)
router.get("/", auth, getMyCertificates)

// 🔍 Detalle
router.get("/:id", auth, getCertificateById)

// 🎓 Emitir (solo teacher/admin/superadmin)
router.post("/", auth, (req, res, next) => {
  const role = req.user.role
  if (role !== "teacher" && role !== "admin" && role !== "superadmin") {
    return res.status(403).json({ message: "Solo profesores o admin" })
  }
  next()
}, issueCertificate)

// ❌ Eliminar (admin/superadmin)
router.delete("/:id", auth, (req, res, next) => {
  const role = req.user.role
  if (role !== "admin" && role !== "superadmin") {
    return res.status(403).json({ message: "Solo admin" })
  }
  next()
}, deleteCertificate)

module.exports = router