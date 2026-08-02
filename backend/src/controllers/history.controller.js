const db = require("../config/db")

exports.saveHistory = async (req, res) => {
  try {
    const { game_id } = req.body

    await db.query(
      "INSERT INTO game_history (user_id, game_id) VALUES ($1,$2)",
      [req.user.id, game_id]
    )

    res.json({ message: "Historial guardado" })
  } catch (error) {
    res.status(500).json({ message: "Error guardando historial" })
  }
}

exports.getHistory = async (req, res) => {
  try {
    const result = await db.query(
      `SELECT g.* FROM game_history h
       JOIN games g ON g.id = h.game_id
       WHERE h.user_id = $1
       ORDER BY h.played_at DESC`,
      [req.user.id]
    )

    res.json(result.rows)
  } catch (error) {
    res.status(500).json({ message: "Error obteniendo historial" })
  }
}