const db = require("../config/db")

exports.getEvents = async (req, res) => {
  const result = await db.query(
    "SELECT * FROM events WHERE user_id = $1",
    [req.user.id]
  )

  res.json(result.rows)
}

exports.createEvent = async (req, res) => {
  const { title, date } = req.body

  await db.query(
    "INSERT INTO events (title, date, user_id) VALUES ($1,$2,$3)",
    [title, date, req.user.id]
  )

  res.json({ message: "Evento creado" })
}