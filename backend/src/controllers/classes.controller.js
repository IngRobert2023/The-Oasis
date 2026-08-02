const db = require("../config/db")

exports.createClass = async (req, res) => {
  const { room_id } = req.body

  const result = await db.query(
    "INSERT INTO classes (room_id, teacher_id) VALUES ($1, $2) RETURNING *",
    [room_id, req.user.id]
  )

  res.json(result.rows[0])
}