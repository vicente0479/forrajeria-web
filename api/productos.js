export default function handler(req, res) {
  if (req.method === "GET") {
    const productos = [
      { id: 1, nombre: "Alimento para perro", precio: 2000 },
      { id: 2, nombre: "Alpiste", precio: 900 }
    ];

    return res.status(200).json(productos);
  }

  return res.status(405).json({ error: "Método no permitido" });
}
