const Product = require('./Product');

class Order {
  constructor(items) {
    this.items = items;
    this.total = this.calculateTotal();
    this.createdAt = new Date();
  }

  calculateTotal() {
    return this.items.reduce((total, item) => {
      const product = Product.findById(item.id);
      return total + (product ? product.price * item.quantity : 0);
    }, 0);
  }

  process() {
    console.log('\n🛒 New Order!');
    
    this.items.forEach(item => {
      const product = Product.findById(item.id);
      if (product) {
        const itemTotal = product.price * item.quantity;
        console.log(`   ${product.name} x${item.quantity} = $${itemTotal.toFixed(2)}`);
      }
    });
    
    console.log(`   Total: $${this.total.toFixed(2)}\n`);
    
    return { success: true, message: 'Order placed successfully!', total: this.total };
  }
}

module.exports = Order;