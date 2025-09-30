const Order = require('../models/Order');

const orderController = {
  checkout: (req, res) => {
    const { items } = req.body;
    const order = new Order(items);
    const result = order.process();
    res.json(result);
  }
};

module.exports = orderController;