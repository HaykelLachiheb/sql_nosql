const express = require('express');
const router = express.Router();

const NoSQL = require('./controllers/NoSQLcontroller');
const SQL = require('./controllers/SQLcontroller');

// MongoDB routes
router.post('/mongo/products', NoSQL.createProduct);
router.get('/mongo/products', NoSQL.getAllProducts);
router.get('/mongo/products/:id', NoSQL.getProductById);
router.put('/mongo/products/:id', NoSQL.updateProduct);
router.delete('/mongo/products/:id', NoSQL.deleteProduct);

// MySQL routes
router.post('/sql/products', SQL.createProduct);
router.get('/sql/products', SQL.getAllProducts);
router.get('/sql/products/:id', SQL.getProductById);
router.put('/sql/products/:id', SQL.updateProduct);
router.delete('/sql/products/:id', SQL.deleteProduct);

module.exports = router;
