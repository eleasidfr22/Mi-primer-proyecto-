const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Base de datos en memoria (simulada)
let products = [
  { id: 1, name: 'Laptop HP', price: 15000, stock: 5, category: 'Electrónica', description: 'Laptop empresarial' },
  { id: 2, name: 'Mouse Logitech', price: 350, stock: 20, category: 'Electrónica', description: 'Mouse inalámbrico' },
  { id: 3, name: 'Teclado Mecánico', price: 1200, stock: 10, category: 'Electrónica', description: 'Teclado RGB' },
  { id: 4, name: 'Monitor Samsung 24"', price: 3500, stock: 8, category: 'Electrónica', description: 'Monitor Full HD' },
  { id: 5, name: 'Webcam Logitech', price: 800, stock: 15, category: 'Electrónica', description: 'Webcam 1080p' }
];

let nextId = 6;

// Rutas

// GET - Obtener todos los productos
app.get('/api/products', (req, res) => {
  res.json(products);
});

// GET - Obtener un producto por ID
app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  
  if (!product) {
    return res.status(404).json({ message: 'Producto no encontrado' });
  }
  
  res.json(product);
});

// POST - Crear un nuevo producto
app.post('/api/products', (req, res) => {
  const { name, price, stock, category, description } = req.body;
  
  if (!name || !price || !stock || !category) {
    return res.status(400).json({ message: 'Faltan campos requeridos' });
  }
  
  const newProduct = {
    id: nextId++,
    name,
    price: parseFloat(price),
    stock: parseInt(stock),
    category,
    description: description || ''
  };
  
  products.push(newProduct);
  res.status(201).json(newProduct);
});

// PUT - Actualizar un producto
app.put('/api/products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = products.findIndex(p => p.id === id);
  
  if (index === -1) {
    return res.status(404).json({ message: 'Producto no encontrado' });
  }
  
  const { name, price, stock, category, description } = req.body;
  
  products[index] = {
    ...products[index],
    name: name || products[index].name,
    price: price !== undefined ? parseFloat(price) : products[index].price,
    stock: stock !== undefined ? parseInt(stock) : products[index].stock,
    category: category || products[index].category,
    description: description !== undefined ? description : products[index].description
  };
  
  res.json(products[index]);
});

// DELETE - Eliminar un producto
app.delete('/api/products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = products.findIndex(p => p.id === id);
  
  if (index === -1) {
    return res.status(404).json({ message: 'Producto no encontrado' });
  }
  
  products.splice(index, 1);
  res.json({ message: 'Producto eliminado correctamente' });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
  console.log(`📦 API disponible en http://localhost:${PORT}/api/products`);
});