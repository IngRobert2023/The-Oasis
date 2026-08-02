module.exports = (req, res, next) => {
  try {
    const user = req.user

    if (!user) {
      return res.status(401).json({ message: "No autenticado" })
    }

    // 🔥 ahora acepta admin y superadmin
    if (user.role !== "admin" && user.role !== "superadmin") {
      return res.status(403).json({ message: "Acceso denegado: solo admin" })
    }

    next()

  } catch (error) {
    return res.status(500).json({ message: "Error en autorización" })
  }
}