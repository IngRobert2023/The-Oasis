const db = require("../config/db")

// 🔍 obtener cursos
exports.getCourses = async (req, res) => {
  try {
    const result = await db.query(`
      SELECT courses.*, users.name as teacher_name
      FROM courses
      LEFT JOIN users ON users.id = courses.teacher_id
      ORDER BY courses.id DESC
    `)

    res.json(result.rows)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: "Error obteniendo cursos" })
  }
}

// ➕ crear curso (teacher/admin)
exports.createCourse = async (req, res) => {
  try {
    const { title, description, thumbnail } = req.body
    const teacher_id = req.user.id

    if (!title) {
      return res.status(400).json({ message: "Título obligatorio" })
    }

    const result = await db.query(
      `INSERT INTO courses (title, description, thumbnail, teacher_id)
       VALUES ($1,$2,$3,$4) RETURNING *`,
      [title, description, thumbnail, teacher_id]
    )

    res.json(result.rows[0])
  } catch (error) {
    res.status(500).json({ message: "Error creando curso" })
  }
}

// 📚 inscribirse
exports.enrollCourse = async (req, res) => {
  try {
    const user_id = req.user.id
    const { course_id } = req.body

    await db.query(
      "INSERT INTO enrollments (user_id, course_id) VALUES ($1,$2)",
      [user_id, course_id]
    )

    res.json({ message: "Inscrito correctamente" })
  } catch (error) {
    res.status(500).json({ message: "Error inscribiendo" })
  }
}