import express from 'express';
import cors from 'cors';
import Database from 'better-sqlite3';

const app = express();
const db = new Database('cart.db');

app.use(cors());
app.use(express.json());

db.exec(`
  CREATE TABLE IF NOT EXISTS cart (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    productId INTEGER,
    quantity INTEGER
  )
`);

const products = [
  { id: 1, name: 'Laptop', price: 999 },
  { id: 2, name: 'Phone', price: 599 },
  { id: 3, name: 'Headphones', price: 199 },
  { id: 4, name: 'Keyboard', price: 79 },
  { id: 5, name: 'Mouse', price: 49 },
  { id: 6, name: 'Monitor', price: 299 },
  { id: 7, name: 'Webcam', price: 89 },
  { id: 8, name: 'Speaker', price: 129 }
];

app.get('/api/products', (req, res) => {
  res.json(products);
});

app.post('/api/cart', (req, res) => {
  const { productId, quantity } = req.body;
  const existing = db.prepare('SELECT * FROM cart WHERE productId = ?').get(productId);
  
  if (existing) {
    db.prepare('UPDATE cart SET quantity = quantity + ? WHERE productId = ?').run(quantity, productId);
  } else {
    db.prepare('INSERT INTO cart (productId, quantity) VALUES (?, ?)').run(productId, quantity);
  }
  
  res.json({ success: true });
});

app.delete('/api/cart/:id', (req, res) => {
  db.prepare('DELETE FROM cart WHERE id = ?').run(req.params.id);
  res.json({ success: true });
});

app.get('/api/cart', (req, res) => {
  const cartItems = db.prepare('SELECT * FROM cart').all();
  const items = cartItems.map(item => {
    const product = products.find(p => p.id === item.productId);
    return { id: item.id, productId: item.productId, quantity: item.quantity, name: product?.name, price: product?.price };
  }).filter(item => item.name);
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  res.json({ items, total });
});

app.post('/api/checkout', (req, res) => {
  const { cartItems } = req.body;
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  db.prepare('DELETE FROM cart').run();
  res.json({ total, timestamp: new Date().toISOString() });
});

app.listen(5000, () => {
  console.log('Server running on port 5000');
});
