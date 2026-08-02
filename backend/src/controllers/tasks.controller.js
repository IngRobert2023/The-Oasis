const db = require("../config/db")

// 🔍 obtener tareas por curso
exports.getTasks = async (req, res) => {
  try {
    const { course_id } = req.query

    const result = await db.query(
      "SELECT * FROM tasks WHERE course_id = $1 ORDER BY id DESC",
      [course_id]
    )

    res.json(result.rows)
  } catch (error) {
    res.status(500).json({ message: "Error obteniendo tareas" })
  }
}

// ➕ crear tarea (profesor)
exports.createTask = async (req, res) => {
  try {
    const { title, description, course_id, due_date } = req.body

    const result = await db.query(
      `INSERT INTO tasks (title, description, course_id, due_date)
       VALUES ($1,$2,$3,$4) RETURNING *`,
      [title, description, course_id, due_date]
    )

    res.json(result.rows[0])
  } catch (error) {
    res.status(500).json({ message: "Error creando tarea" })
  }
}

// 📤 enviar tarea (estudiante)
exports.submitTask = async (req, res) => {
  try {
    const { task_id, content } = req.body
    const user_id = req.user.id

    await db.query(
      `INSERT INTO submissions (task_id, user_id, content)
       VALUES ($1,$2,$3)`,
      [task_id, user_id, content]
    )

    res.json({ message: "Tarea enviada" })
  } catch (error) {
    res.status(500).json({ message: "Error enviando tarea" })
  }
}