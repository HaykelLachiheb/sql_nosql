const express = require('express');
const mongoose = require('mongoose');
const routes = require('./routes');
const createProductTable = require('./models/Product.sql');
const mysql = require('mysql2/promise');
const dbConfig = require('./dbConfig');

const app = express();
app.use(express.json());
app.use(routes);

// MongoDB connection
mongoose.connect('mongodb://localhost:27017/products_db', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});
mongoose.connection.once('open', () => {
  console.log('Connected to MongoDB');
});

// MySQL table creation
(async () => {
  try {
    const conn = await mysql.createConnection(dbConfig);
    await conn.query(createProductTable);
    await conn.end();
    console.log('MySQL products table ready');
  } catch (err) {
    console.error('MySQL table creation error:', err.message);
  }
})();

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
