import express from "express";
import productos from "./api/productos.js";

const app = express();
const PORT = 3001;

// Servir la carpeta public
app.use(express.static("public"));

// Endpoint API
app.get("/api/productos", productos);

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
