class Product {
  constructor(id, name, price, imageUrl) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.imageUrl = imageUrl;
  }

  static getAll() {
    return [
      new Product(1, 'Laptop', 999.99, 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=200&h=200&fit=crop'),
      new Product(2, 'Smartphone', 699.99, 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=200&h=200&fit=crop'),
      new Product(3, 'Headphones', 199.99, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&h=200&fit=crop'),
      new Product(4, 'Tablet', 399.99, 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=200&h=200&fit=crop'),
      new Product(5, 'Smart Watch', 299.99, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&h=200&fit=crop'),
      new Product(6, 'Camera', 799.99, 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=200&h=200&fit=crop'),
      new Product(7, 'Gaming Console', 499.99, 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=200&h=200&fit=crop'),
      new Product(8, 'Bluetooth Speaker', 149.99, 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=200&h=200&fit=crop')
    ];
  }

  static findById(id) {
    return this.getAll().find(product => product.id === id);
  }
}

module.exports = Product;