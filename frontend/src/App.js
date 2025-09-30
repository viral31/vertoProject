import React, { useState, useEffect } from 'react';
import ProductCard from './components/ProductCard';
import CartModal from './components/CartModal';
import { useCart } from './hooks/useCart';
import { api } from './services/api';
import './App.css';

function App() {
  const [products, setProducts] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const { cart, addToCart, updateQuantity, clearCart, getTotalItems } = useCart();

  useEffect(() => {
    api.getProducts().then(setProducts);
  }, []);

  const handleCheckout = async () => {
    if (cart.length === 0) {
      alert('Your cart is empty!');
      return;
    }

    const result = await api.checkout(cart);
    if (result.success) {
      alert(`Order placed! Total: $${result.total.toFixed(2)}`);
      clearCart();
      setShowCart(false);
    }
  };

  return (
    <div className="App">
      <header>
        <h1>Shopping Cart</h1>
        <button className="cart-btn" onClick={() => setShowCart(true)}>
          Cart ({getTotalItems()})
        </button>
      </header>

      <main>
        <div className="products-grid">
          {products.map(product => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onAddToCart={addToCart} 
            />
          ))}
        </div>
      </main>

      <CartModal
        isOpen={showCart}
        onClose={() => setShowCart(false)}
        cart={cart}
        products={products}
        onUpdateQuantity={updateQuantity}
        onCheckout={handleCheckout}
      />
    </div>
  );
}

export default App;