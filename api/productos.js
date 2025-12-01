import pool from "../db/db.js";

export default async function handler(req, res) {
  if (req.method === "GET") {
    try {
      const result = await pool.query("SELECT * FROM productos");
      return res.status(200).json(result.rows);
    } catch (error) {
      console.error("Error al consultar productos:", error);
      return res.status(500).json({ error: "Error en el servidor" });
    }
  }

  return res.status(405).json({ error: "Método no permitido" });
}
