const db = require('../db/db');

const getAllProducts = async () => {
  const result = await db.query('SELECT * FROM products');
  return result.rows;
};

const getProductById = async (id) => {
  const result = await db.query('SELECT * FROM products WHERE id = $1', [id]);
  return result.rows[0];
};

module.exports = { getAllProducts, getProductById };