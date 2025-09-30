const Product = require('../models/Product');

const productController = {
  getAllProducts: (req, res) => {
    const products = Product.getAll();
    res.json(products);
  }
};

module.exports = productController;