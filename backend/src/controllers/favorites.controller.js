const db = require("../config/db")

// agregar o quitar favorito
exports.toggleFavorite = async (req, res) => {
  try {
    const { game_id } = req.body
    const user_id = req.user.id

    const exists = await db.query(
      "SELECT * FROM favorites WHERE user_id=$1 AND game_id=$2",
      [user_id, game_id]
    )

    if (exists.rows.length > 0) {
      await db.query(
        "DELETE FROM favorites WHERE user_id=$1 AND game_id=$2",
        [user_id, game_id]
      )
      return res.json({ message: "Eliminado de favoritos" })
    }

    await db.query(
      "INSERT INTO favorites (user_id, game_id) VALUES ($1,$2)",
      [user_id, game_id]
    )

    res.json({ message: "Agregado a favoritos" })

  } catch (error) {
    res.status(500).json({ message: "Error favoritos" })
  }
}

// obtener favoritos
exports.getFavorites = async (req, res) => {
  try {
    const result = await db.query(
      `SELECT g.* FROM favorites f
       JOIN games g ON g.id = f.game_id
       WHERE f.user_id = $1`,
      [req.user.id]
    )

    res.json(result.rows)
  } catch (error) {
    res.status(500).json({ message: "Error obteniendo favoritos" })
  }
}