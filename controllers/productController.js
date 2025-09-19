let products = require("../models/productModel");

// Obtener todos los productos
const getProducts = (req, res) => {
  res.json(products);
};

// Obtener producto por id
const getProductById = (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) {
    return res.status(404).json({ message: "Producto no encontrado" });
  }
  res.json(product);
};

// Crear un nuevo producto
const createProduct = (req, res) => {
  const { name, price } = req.body;
  const newProduct = {
    id: products.length + 1,
    name,
    price,
  };
  products.push(newProduct);
  res.status(201).json(newProduct);
};

// Actualizar producto por id
const updateProduct = (req, res) => {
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
};

// Eliminar producto por id
const deleteProduct = (req, res) => {
  const { id } = req.params;
  const productIndex = products.findIndex(p => p.id === parseInt(id));
  if (productIndex === -1) {
    return res.status(404).json({ message: "Producto no encontrado" });
  }

  products.splice(productIndex, 1);
  res.json({ message: "Producto eliminado correctamente" });
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};