const { Pool } = require("pg")

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "postgres", // ⚠️ IMPORTANTE (ajustado)
  password: "1007139595",
  port: 5432
})

// 🔥 test conexión
pool.connect()
  .then(() => console.log("✅ DB conectada"))
  .catch(err => console.error("❌ Error DB:", err))

module.exports = pool