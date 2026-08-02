const db = require("../config/db")

// guardar puntaje
exports.saveScore = async (req, res) => {
  try {
    const { game_id, score } = req.body

    await db.query(
      "INSERT INTO game_scores (user_id, game_id, score) VALUES ($1,$2,$3)",
      [req.user.id, game_id, score]
    )

    res.json({ message: "Score guardado" })
  } catch (error) {
    res.status(500).json({ message: "Error guardando score" })
  }
}

// ranking top
exports.getRanking = async (req, res) => {
  try {
    const { game_id } = req.params

    const result = await db.query(
      `SELECT u.name, s.score
       FROM game_scores s
       JOIN users u ON u.id = s.user_id
       WHERE s.game_id = $1
       ORDER BY s.score DESC
       LIMIT 10`,
      [game_id]
    )

    res.json(result.rows)
  } catch (error) {
    res.status(500).json({ message: "Error ranking" })
  }
}