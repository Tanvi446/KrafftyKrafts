import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useFavorites } from '../context/FavoritesContext';
import ProductCard from '../components/ProductCard';

export default function CustomerAccount() {
  const { user } = useAuth();
  const { favorites } = useFavorites();
  const [tab, setTab] = useState('orders');

  return (
    <div className="container-fluid px-0 h-100" style={{ display: 'flex', minHeight: 'calc(100vh - 68px)' }}>
       {/* SIDEBAR */}
       <div style={{ width: '280px', background: 'white', borderRight: '1px solid var(--border)', padding: '2rem 0' }}>
         <div className="px-4 mb-4 pb-4 border-bottom d-flex align-items-center gap-3">
           <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'var(--sage-pale)', color: 'var(--sage)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', fontWeight: 600 }}>
             {user ? user.name[0] : 'U'}
           </div>
           <div>
             <div style={{ fontWeight: 600, color: 'var(--ink)' }}>{user ? user.name : 'User'}</div>
             <div style={{ fontSize: '0.75rem', color: 'var(--ink-light)' }}>Member ✦</div>
           </div>
         </div>
         
         <div className="px-3">
           <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--ink-light)', padding: '0 1rem', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Account</div>
           <button onClick={() => setTab('orders')} className="btn text-start w-100 mb-1" style={{ padding: '10px 16px', borderRadius: '8px', background: tab === 'orders' ? 'var(--cream)' : 'transparent', color: tab === 'orders' ? 'var(--terracotta)' : 'var(--ink)' }}>📦 My Orders</button>
           <button onClick={() => setTab('wishlist')} className="btn text-start w-100 mb-1" style={{ padding: '10px 16px', borderRadius: '8px', background: tab === 'wishlist' ? 'var(--cream)' : 'transparent', color: tab === 'wishlist' ? 'var(--terracotta)' : 'var(--ink)' }}>❤️ Wishlist ({favorites.length})</button>
           <button onClick={() => setTab('settings')} className="btn text-start w-100 mb-1" style={{ padding: '10px 16px', borderRadius: '8px', background: tab === 'settings' ? 'var(--cream)' : 'transparent', color: tab === 'settings' ? 'var(--terracotta)' : 'var(--ink)' }}>⚙️ Settings</button>
         </div>
       </div>

       {/* MAIN CONTENT */}
       <div style={{ flex: 1, padding: '3rem' }}>
         {tab === 'orders' && (
           <>
             <h2 className="section-title mb-1">Order History</h2>
             <p className="mb-5 text-muted">Track your recent purchases and shipments.</p>
             <div className="p-5 text-center" style={{ background: 'white', border: '1px solid var(--border)', borderRadius: '16px' }}>
                <h4 className="text-muted">No recent orders</h4>
                <p className="text-muted">When you buy art, you'll track it here.</p>
                <button className="btn btn-outline mt-3">Explore Gallery</button>
             </div>
           </>
         )}

         {tab === 'wishlist' && (
           <>
             <div className="d-flex justify-content-between align-items-center mb-5">
               <div>
                 <h2 className="section-title m-0">My Wishlist</h2>
                 <p className="mb-0 text-muted mt-2">Pieces you've saved for later.</p>
               </div>
             </div>
             
             {favorites.length === 0 ? (
               <div className="p-5 text-center" style={{ background: 'white', border: '1px solid var(--border)', borderRadius: '16px' }}>
                  <div style={{ fontSize: '3rem' }} className="mb-3">💝</div>
                  <h4 className="text-muted">Your wishlist is empty</h4>
                  <p className="text-muted">Click the heart to save items here.</p>
               </div>
             ) : (
               <div className="row g-4">
                 {favorites.map(p => (
                   <div className="col-md-6 col-lg-4" key={p.id}>
                     <ProductCard p={p} />
                   </div>
                 ))}
               </div>
             )}
           </>
         )}
         
         {tab === 'settings' && (
           <div style={{ maxWidth: '600px' }}>
              <h2 className="section-title mb-4">Account Settings</h2>
              <div style={{ background: 'white', padding: '2rem', borderRadius: '16px', border: '1px solid var(--border)' }}>
                 <div className="mb-4">
                   <label className="form-label" style={{ fontWeight: 600, fontSize: '0.85rem' }}>Full Name</label>
                   <input type="text" className="form-control" defaultValue={user ? user.name : ''} />
                 </div>
                 <div className="mb-4">
                   <label className="form-label" style={{ fontWeight: 600, fontSize: '0.85rem' }}>Shipping Address</label>
                   <textarea className="form-control" rows="3" placeholder="Enter your full delivery address"></textarea>
                 </div>
                 <button className="btn btn-primary" onClick={() => alert('Settings saved!')}>Save Changes</button>
              </div>
           </div>
         )}
       </div>
    </div>
  );
}
