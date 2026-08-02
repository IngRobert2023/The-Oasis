const db = require("../config/db")

// subir archivo
exports.uploadFile = async (req, res) => {
  try {
    const { task_id } = req.body

    const file = req.file.filename

    await db.query(
      `INSERT INTO submissions (task_id, user_id, content)
       VALUES ($1,$2,$3)`,
      [task_id, req.user.id, file]
    )

    res.json({ message: "Archivo subido", file })
  } catch (error) {
    res.status(500).json({ message: "Error subiendo archivo" })
  }
}