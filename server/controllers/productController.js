const { getAllProducts, getProductById } = require('../models/productModel');

const getProducts = async (req, res) => {
  try {
    const products = await getAllProducts();
    res.json(products);
  } catch (error) {
    console.error('Error fetching products:', error); // <-- log para depuración
    res.status(500).json({ error: 'Error fetching products' });
  }
};

const getProduct = async (req, res) => {
  try {
    const product = await getProductById(req.params.id);
    res.json(product);
  } catch (error) {
    console.error('Error fetching product:', error); // <-- log para depuración
    res.status(500).json({ error: 'Error fetching product' });
  }
};

module.exports = { getProducts, getProduct };