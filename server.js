const express = require("express");
const bodyParser = require("body-parser");

const app = express();
const PORT = 3030;

// Middleware para leer JSON
app.use(bodyParser.json());

// Base de datos simulada en memoria
let products = [
  { id: 1, name: "Laptop", price: 1200 },
  { id: 2, name: "Smartphone", price: 800 },
];

// -------------------- CRUD --------------------

// Crear producto
app.post("/api/products", (req, res) => {
  const { name, price } = req.body;
  const newProduct = {
    id: products.length + 1,
    name,
    price,
  };
  products.push(newProduct);
  res.status(201).json(newProduct);
});

// Listar productos
app.get("/api/products", (req, res) => {
  res.json(products);
});

// Obtener producto por id
app.get("/api/products/:id", (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) {
    return res.status(404).json({ message: "Producto no encontrado" });
  }
  res.json(product);
});

// Actualizar producto
app.put("/api/products/:id", (req, res) => {
  const { id } = req.params;
  const { name, price } = req.body;

  const productIndex = products.findIndex(p => p.id === parseInt(id));
  if (productIndex === -1) {
    return res.status(404).json({ message: "Producto no encontrado" });
  }

  products[productIndex] = {
    id: parseInt(id),
    name,
    price,
  };

  res.json(products[productIndex]);
});

// Eliminar producto
app.delete("/api/products/:id", (req, res) => {
  const { id } = req.params;
  const productIndex = products.findIndex(p => p.id === parseInt(id));
  if (productIndex === -1) {
    return res.status(404).json({ message: "Producto no encontrado" });
  }

  products.splice(productIndex, 1);
  res.json({ message: "Producto eliminado correctamente" });
});

// -----------------------------------------------

app.listen(PORT, () => {
  console.log(`Servidor Node.js escuchando en puerto ${PORT}`);
});