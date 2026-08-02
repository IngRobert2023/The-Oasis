const db = require("../config/db")

// 📊 dashboard profesor
exports.getTeacherDashboard = async (req, res) => {
  try {
    const teacher_id = req.user.id

    const courses = await db.query(
      "SELECT * FROM courses WHERE teacher_id = $1",
      [teacher_id]
    )

    const students = await db.query(`
      SELECT COUNT(*) FROM enrollments
      JOIN courses ON courses.id = enrollments.course_id
      WHERE courses.teacher_id = $1
    `, [teacher_id])

    const tasks = await db.query(`
      SELECT COUNT(*) FROM tasks
      JOIN courses ON courses.id = tasks.course_id
      WHERE courses.teacher_id = $1
    `, [teacher_id])

    res.json({
      courses: courses.rows,
      total_students: students.rows[0].count,
      total_tasks: tasks.rows[0].count
    })

  } catch (error) {
    res.status(500).json({ message: "Error dashboard profesor" })
  }
}