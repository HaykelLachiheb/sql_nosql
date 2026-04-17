const mysql = require('mysql2/promise');
const dbConfig = require('../dbConfig'); // You should create this file with your MySQL config

// Helper to get connection
async function getConnection() {
  return mysql.createConnection(dbConfig);
}

// Create Product
exports.createProduct = async (req, res) => {
  const { name, price, category, inStock = true } = req.body;
  try {
    const conn = await getConnection();
    const [result] = await conn.execute(
      'INSERT INTO products (name, price, category, inStock) VALUES (?, ?, ?, ?)',
      [name, price, category, inStock]
    );
    await conn.end();
    res.status(201).json({ id: result.insertId, name, price, category, inStock });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get All Products
exports.getAllProducts = async (req, res) => {
  try {
    const conn = await getConnection();
    const [rows] = await conn.execute('SELECT * FROM products');
    await conn.end();
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get Product by ID
exports.getProductById = async (req, res) => {
  try {
    const conn = await getConnection();
    const [rows] = await conn.execute('SELECT * FROM products WHERE id = ?', [req.params.id]);
    await conn.end();
    if (rows.length === 0) return res.status(404).json({ error: 'Product not found' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update Product
exports.updateProduct = async (req, res) => {
  const { name, price, category, inStock } = req.body;
  try {
    const conn = await getConnection();
    const [result] = await conn.execute(
      'UPDATE products SET name = ?, price = ?, category = ?, inStock = ? WHERE id = ?',
      [name, price, category, inStock, req.params.id]
    );
    await conn.end();
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Product not found' });
    res.json({ id: req.params.id, name, price, category, inStock });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Delete Product
exports.deleteProduct = async (req, res) => {
  try {
    const conn = await getConnection();
    const [result] = await conn.execute('DELETE FROM products WHERE id = ?', [req.params.id]);
    await conn.end();
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Product not found' });
    res.json({ message: 'Product deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
