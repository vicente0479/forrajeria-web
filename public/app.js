console.log("App.js cargado correctamente");

// Función que se usará en productos.html para leer los productos desde la API
async function cargarProductos() {
  try {
    const response = await fetch("http://localhost:3001/api/productos");
    const data = await response.json();

    console.log("Productos recibidos:", data);

    const contenedor = document.getElementById("lista-productos");

    contenedor.innerHTML = data
      .map(
        (p) => `
        <div class="producto">
          <h3>${p.nombre}</h3>
          <p>Precio: $${p.precio}</p>
        </div>
      `
      )
      .join("");
  } catch (error) {
    console.error("Error cargando productos:", error);
  }
}
