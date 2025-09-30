import React from 'react';

const CartModal = ({ isOpen, onClose, cart, products, onUpdateQuantity, onCheckout }) => {
  if (!isOpen) return null;

  const total = cart.reduce((sum, item) => {
    const product = products.find(p => p.id === item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);

  return (
    <div className="modal" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <span className="close" onClick={onClose}>&times;</span>
        <h2>Shopping Cart</h2>
        <div className="cart-items">
          {cart.length === 0 ? (
            <div className="empty-cart">Your cart is empty</div>
          ) : (
            cart.map(item => {
              const product = products.find(p => p.id === item.id);
              if (!product) return null;
              
              return (
                <div key={item.id} className="cart-item">
                  <div>
                    <strong>{product.name}</strong><br />
                    ${product.price.toFixed(2)} each
                  </div>
                  <div className="quantity-controls">
                    <button 
                      className="quantity-btn" 
                      onClick={() => onUpdateQuantity(item.id, -1)}
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button 
                      className="quantity-btn" 
                      onClick={() => onUpdateQuantity(item.id, 1)}
                    >
                      +
                    </button>
                  </div>
                  <div>${(product.price * item.quantity).toFixed(2)}</div>
                </div>
              );
            })
          )}
        </div>
        <div className="cart-total">
          <strong>Total: ${total.toFixed(2)}</strong>
        </div>
        <button className="checkout-btn" onClick={onCheckout}>
          Checkout
        </button>
      </div>
    </div>
  );
};

export default CartModal;