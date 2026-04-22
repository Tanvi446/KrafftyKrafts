import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '../data';
import { FiTrash2, FiMinus, FiPlus } from 'react-icons/fi';

export default function Cart() {
  const [items, setItems] = useState([
    { ...PRODUCTS[0], quantity: 1 },
    { ...PRODUCTS[1], quantity: 2 }
  ]);

  const updateQty = (id, delta) => {
    setItems(items.map(item => {
      if (item.id === id) {
        const newQ = item.quantity + delta;
        return { ...item, quantity: newQ > 0 ? newQ : 1 };
      }
      return item;
    }));
  };

  const remove = id => setItems(items.filter(i => i.id !== id));

  const subtotal = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <div className="container py-5" style={{ minHeight: '70vh' }}>
      <h1 className="section-title mb-5">Your Cart</h1>
      
      {items.length === 0 ? (
        <div className="text-center py-5">
           <h2 style={{ color: 'var(--ink-light)' }}>Your cart is empty</h2>
           <Link to="/explore" className="btn btn-primary mt-3">Continue Shopping</Link>
        </div>
      ) : (
        <div className="row g-5">
          <div className="col-lg-8">
            <div style={{ background: 'white', borderRadius: '16px', border: '1px solid var(--border)', overflow: 'hidden' }}>
              <table className="table mb-0" style={{ verticalAlign: 'middle' }}>
                <thead style={{ background: 'var(--cream)', color: 'var(--ink-light)', fontSize: '0.85rem' }}>
                  <tr>
                    <th className="pt-3 pb-3 ps-4 border-0">Product</th>
                    <th className="pt-3 pb-3 border-0">Quantity</th>
                    <th className="pt-3 pb-3 border-0">Total</th>
                    <th className="pt-3 pb-3 pe-4 border-0 text-end"></th>
                  </tr>
                </thead>
                <tbody>
                  {items.map(item => (
                    <tr key={item.id}>
                      <td className="ps-4 py-4 border-bottom">
                         <div className="d-flex align-items-center gap-3">
                           <div style={{ width: '80px', height: '80px', background: item.bg, borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem' }}>
                             {item.image}
                           </div>
                           <div>
                             <div style={{ fontWeight: 600, fontSize: '1.1rem' }}>{item.name}</div>
                             <div style={{ fontSize: '0.8rem', color: 'var(--sage)' }}>by {item.artist}</div>
                             <div style={{ fontSize: '0.9rem', color: 'var(--ink-light)', marginTop: '4px' }}>₹{item.price.toLocaleString('en-IN')}</div>
                           </div>
                         </div>
                      </td>
                      <td className="py-4 border-bottom">
                        <div className="d-flex align-items-center gap-2" style={{ border: '1px solid var(--border)', borderRadius: '8px', width: 'fit-content', padding: '4px 8px' }}>
                          <button className="btn btn-sm p-1" onClick={() => updateQty(item.id, -1)}><FiMinus /></button>
                          <span style={{ width: '20px', textAlign: 'center', fontWeight: 600 }}>{item.quantity}</span>
                          <button className="btn btn-sm p-1" onClick={() => updateQty(item.id, 1)}><FiPlus /></button>
                        </div>
                      </td>
                      <td className="py-4 border-bottom" style={{ fontWeight: 600, fontSize: '1.1rem' }}>
                        ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                      </td>
                      <td className="pe-4 py-4 border-bottom text-end">
                        <button className="btn" style={{ color: '#D41539' }} onClick={() => remove(item.id)}><FiTrash2 size={20} /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            <div className="mt-4">
              <Link to="/explore" style={{ color: 'var(--ink-light)', fontWeight: 500 }}>← Continue Shopping</Link>
            </div>
          </div>
          
          <div className="col-lg-4">
             <div style={{ background: 'white', borderRadius: '16px', border: '1px solid var(--border)', padding: '2rem' }}>
                <h4 style={{ fontFamily: 'Playfair Display', fontWeight: 700 }} className="mb-4">Order Summary</h4>
                
                <div className="d-flex justify-content-between mb-3 text-muted">
                  <span>Subtotal</span>
                  <span style={{ color: 'var(--ink)' }}>₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="d-flex justify-content-between mb-3 text-muted">
                  <span>Shipping</span>
                  <span style={{ color: 'var(--sage)', fontWeight: 600 }}>Free</span>
                </div>
                <div className="d-flex justify-content-between mb-4 pb-4 border-bottom text-muted">
                  <span>Platform Protection</span>
                  <span style={{ color: 'var(--ink)' }}>Included</span>
                </div>
                
                <div className="d-flex justify-content-between mb-5">
                  <span style={{ fontSize: '1.2rem', fontWeight: 600 }}>Total</span>
                  <span style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--terracotta)', fontFamily: 'Playfair Display' }}>
                    ₹{subtotal.toLocaleString('en-IN')}
                  </span>
                </div>
                
                <button className="btn btn-primary w-100 py-3" style={{ fontSize: '1.1rem', borderRadius: '12px' }} onClick={() => alert('Proceeding to checkout (Demo)')}>Proceed to Checkout</button>
                <div className="text-center mt-3" style={{ fontSize: '0.75rem', color: 'var(--ink-light)' }}>
                  🔒 Secure checkout · Multiple payment options
                </div>
             </div>
          </div>
        </div>
      )}
    </div>
  );
}
