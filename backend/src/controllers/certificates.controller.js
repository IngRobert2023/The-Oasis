const db = require("../config/db")

// 🔍 Obtener certificados del usuario autenticado
exports.getMyCertificates = async (req, res) => {
  try {
    const user_id = req.user.id

    const result = await db.query(`
      SELECT c.id, c.issued_at, 
             courses.id AS course_id, courses.title AS course_title,
             users.name AS student_name
      FROM certificates c
      JOIN courses ON courses.id = c.course_id
      JOIN users ON users.id = c.user_id
      WHERE c.user_id = $1
      ORDER BY c.id DESC
    `, [user_id])

    res.json(result.rows)
  } catch (error) {
    console.error("❌ getMyCertificates:", error)
    res.status(500).json({ message: "Error obteniendo certificados" })
  }
}

// 🔍 Obtener un certificado por ID (detalle)
exports.getCertificateById = async (req, res) => {
  try {
    const { id } = req.params

    const result = await db.query(`
      SELECT c.id, c.issued_at, 
             courses.id AS course_id, courses.title AS course_title,
             users.name AS student_name
      FROM certificates c
      JOIN courses ON courses.id = c.course_id
      JOIN users ON users.id = c.user_id
      WHERE c.id = $1
    `, [id])

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Certificado no encontrado" })
    }

    res.json(result.rows[0])
  } catch (error) {
    console.error("❌ getCertificateById:", error)
    res.status(500).json({ message: "Error obteniendo certificado" })
  }
}

// 🎓 Emitir certificado (teacher/admin/superadmin)
// Regla simple: el usuario debe estar inscrito en el curso
exports.issueCertificate = async (req, res) => {
  try {
    const { user_id, course_id } = req.body

    if (!user_id || !course_id) {
      return res.status(400).json({ message: "user_id y course_id son obligatorios" })
    }

    // Verificar inscripción
    const enrolled = await db.query(
      "SELECT * FROM enrollments WHERE user_id = $1 AND course_id = $2",
      [user_id, course_id]
    )

    if (enrolled.rows.length === 0) {
      return res.status(400).json({ message: "El usuario no está inscrito en este curso" })
    }

    // Insertar (con protección por índice único)
    const result = await db.query(
      `INSERT INTO certificates (user_id, course_id)
       VALUES ($1, $2)
       ON CONFLICT (user_id, course_id) DO NOTHING
       RETURNING *`,
      [user_id, course_id]
    )

    if (result.rows.length === 0) {
      return res.json({ message: "Certificado ya existía (no duplicado)" })
    }

    res.json({
      message: "Certificado emitido correctamente",
      certificate: result.rows[0]
    })
  } catch (error) {
    console.error("❌ issueCertificate:", error)
    res.status(500).json({ message: "Error emitiendo certificado" })
  }
}

// ❌ Eliminar certificado (admin/superadmin)
exports.deleteCertificate = async (req, res) => {
  try {
    const { id } = req.params

    const result = await db.query(
      "DELETE FROM certificates WHERE id = $1 RETURNING *",
      [id]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Certificado no encontrado" })
    }

    res.json({ message: "Certificado eliminado", certificate: result.rows[0] })
  } catch (error) {
    console.error("❌ deleteCertificate:", error)
    res.status(500).json({ message: "Error eliminando certificado" })
  }
}