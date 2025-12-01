// backend/server.js
import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Simulación simple: productos en memoria
let products = [];
let nextId = 1;

app.get('/products', (req, res) => {
  res.json(products);
});

app.get('/products/:id', (req, res) => {
  const id = Number(req.params.id);
  const prod = products.find(p => p.id === id);
  if (!prod) return res.status(404).json({ error: 'Producto no encontrado' });
  res.json(prod);
});

app.post('/products', (req, res) => {
  const { name, price, description } = req.body;
  const newProd = { id: nextId++, name, price, description };
  products.push(newProd);
  res.status(201).json(newProd);
});

app.put('/products/:id', (req, res) => {
  const id = Number(req.params.id);
  const idx = products.findIndex(p => p.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Producto no encontrado' });
  const { name, price, description } = req.body;
  products[idx] = { id, name, price, description };
  res.json(products[idx]);
});

app.delete('/products/:id', (req, res) => {
  const id = Number(req.params.id);
  products = products.filter(p => p.id !== id);
  res.status(204).end();
});

app.listen(PORT, () => {
  console.log(`Backend escuchando en http://localhost:${PORT}`);
});
