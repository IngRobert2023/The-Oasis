const db = require("../config/db")

// ================= GET ALL =================
exports.getGames = async (req, res) => {
  try {
    const result = await db.query(
      "SELECT * FROM games ORDER BY id DESC"
    )

    res.json(result.rows)

  } catch (error) {
    console.error("❌ Error obteniendo juegos:", error)
    res.status(500).json({ message: "Error obteniendo juegos" })
  }
}


// ================= GET BY ID =================
exports.getGameById = async (req, res) => {
  try {
    const { id } = req.params

    const result = await db.query(
      "SELECT * FROM games WHERE id = $1",
      [id]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Juego no encontrado" })
    }

    res.json(result.rows[0])

  } catch (error) {
    console.error("❌ Error obteniendo juego:", error)
    res.status(500).json({ message: "Error obteniendo juego" })
  }
}


// ================= CREATE =================
exports.createGame = async (req, res) => {
  try {
    const { title, description, thumbnail, url } = req.body

    if (!title || !url) {
      return res.status(400).json({
        message: "Título y URL son obligatorios"
      })
    }

    const result = await db.query(
      `INSERT INTO games (title, description, thumbnail, url) 
       VALUES ($1, $2, $3, $4) 
       RETURNING *`,
      [
        title,
        description || "",
        thumbnail || null,
        url
      ]
    )

    res.status(201).json({
      message: "Juego creado correctamente",
      game: result.rows[0]
    })

  } catch (error) {
    console.error("❌ Error creando juego:", error)
    res.status(500).json({ message: "Error creando juego" })
  }
}


// ================= DELETE =================
exports.deleteGame = async (req, res) => {
  try {
    const { id } = req.params

    const result = await db.query(
      "DELETE FROM games WHERE id = $1 RETURNING *",
      [id]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Juego no encontrado"
      })
    }

    res.json({
      message: "Juego eliminado correctamente",
      game: result.rows[0]
    })

  } catch (error) {
    console.error("❌ Error eliminando juego:", error)
    res.status(500).json({ message: "Error eliminando juego" })
  }
}