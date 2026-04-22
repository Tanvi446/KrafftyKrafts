import React, { createContext, useState, useContext } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [toast, setToast] = useState({ show: false, message: '' });

  const addToCart = (product) => {
    setCart(prev => {
      const exists = prev.find(i => i.id === product.id);
      if (exists) return prev.map(i => i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i);
      return [...prev, { ...product, quantity: 1 }];
    });
    showToast(`Added ${product.name} to cart!`);
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(i => i.id !== id));
  };

  const updateQuantity = (id, amount) => {
    setCart(prev => prev.map(i => {
      if (i.id === id) {
        const newQ = i.quantity + amount;
        return { ...i, quantity: Math.max(1, newQ) };
      }
      return i;
    }));
  };

  const showToast = (msg) => {
    setToast({ show: true, message: msg });
    setTimeout(() => setToast({ show: false, message: '' }), 3000);
  };

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, cartCount, cartTotal, showToast }}>
      {children}
      {/* GLOBAL TOAST */}
      <div style={{
        position: 'fixed',
        bottom: toast.show ? '20px' : '-100px',
        left: '50%',
        transform: 'translateX(-50%)',
        background: 'var(--ink)',
        color: 'white',
        padding: '12px 24px',
        borderRadius: '30px',
        fontWeight: 600,
        boxShadow: 'var(--shadow-lg)',
        transition: 'bottom 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        gap: '8px'
      }}>
        <span style={{ color: 'var(--sage)' }}>✓</span> {toast.message}
      </div>
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
