const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const db = require("../config/db")

// ================= REGISTER =================
exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body

    // VALIDACIÓN
    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Todos los campos son obligatorios"
      })
    }

    // Verificar si existe
    const userExists = await db.query(
      "SELECT * FROM users WHERE email = $1",
      [email]
    )

    if (userExists.rows.length > 0) {
      return res.status(400).json({
        message: "El usuario ya existe"
      })
    }

    // Encriptar password
    const hashedPassword = await bcrypt.hash(password, 10)

    // 🔥 role por defecto SIEMPRE user
    const result = await db.query(
      `INSERT INTO users (name, email, password, role) 
       VALUES ($1, $2, $3, $4) 
       RETURNING id, name, email, role`,
      [name, email, hashedPassword, "user"]
    )

    res.json({
      message: "Usuario creado correctamente",
      user: result.rows[0]
    })

  } catch (error) {
    console.error("🔥 REGISTER ERROR:", error)
    res.status(500).json({ message: "Error en servidor" })
  }
}


// ================= LOGIN =================
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({
        message: "Campos obligatorios"
      })
    }

    const result = await db.query(
      "SELECT * FROM users WHERE email = $1",
      [email]
    )

    if (result.rows.length === 0) {
      return res.status(400).json({
        message: "Usuario no encontrado"
      })
    }

    const user = result.rows[0]

    const valid = await bcrypt.compare(password, user.password)

    if (!valid) {
      return res.status(400).json({
        message: "Contraseña incorrecta"
      })
    }

    // 🔥 TOKEN PROFESIONAL
    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        role: user.role || "user"
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    )

    res.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role || "user"
      }
    })

  } catch (error) {
    console.error("🔥 LOGIN ERROR:", error)
    res.status(500).json({ message: "Error en servidor" })
  }
}