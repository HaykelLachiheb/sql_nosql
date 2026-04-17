// This file contains the SQL table creation statement for Product
const createProductTable = `
CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  category VARCHAR(255),
  inStock BOOLEAN DEFAULT TRUE
);
`;

module.exports = createProductTable;
