const jwt = require("jsonwebtoken")

module.exports = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization

    // ❌ No hay header
    if (!authHeader) {
      return res.status(401).json({
        message: "Token no proporcionado"
      })
    }

    // ❌ Formato incorrecto
    if (!authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Formato de token inválido"
      })
    }

    const token = authHeader.split(" ")[1]

    // 🔥 Verificar token
    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    // ❌ Seguridad básica
    if (!decoded || !decoded.id) {
      return res.status(401).json({
        message: "Token inválido"
      })
    }

    // 🔥 IMPORTANTE: aquí viene el role
    req.user = {
      id: decoded.id,
      email: decoded.email,
      role: decoded.role || "user"
    }

    next()

  } catch (error) {
    console.error("❌ Error en auth middleware:", error.message)

    return res.status(401).json({
      message: "Token inválido o expirado"
    })
  }
}