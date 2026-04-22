import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Auth() {
  const [tab, setTab] = useState('login');
  const [type, setType] = useState('customer');
  const [name, setName] = useState('');
  const nav = useNavigate();
  const { login } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();
    const loginName = tab === 'signup' ? name : (type === 'artist' ? 'Artisan Studio' : 'ArtVault Member');
    login({ name: loginName, role: type });
    if(type === 'artist') nav('/dashboard');
    else nav('/account');
  };

  return (
    <div className="container py-5" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ width: '100%', maxWidth: '440px', background: 'white', padding: '2.5rem', borderRadius: '24px', border: '1px solid var(--border)', boxShadow: 'var(--shadow-lg)' }}>
         <h2 style={{ fontFamily: 'Playfair Display', textAlign: 'center', fontWeight: 700 }} className="mb-4">
           Welcome to Art<span style={{ color: 'var(--terracotta)' }}>Vault</span>
         </h2>
         
         <div className="d-flex mb-4 p-1" style={{ background: 'var(--cream)', borderRadius: '12px' }}>
           <button className={`btn flex-grow-1 ${tab === 'login' ? 'bg-white shadow-sm' : ''}`} style={{ border: 'none', fontWeight: 600 }} onClick={() => setTab('login')}>Sign In</button>
           <button className={`btn flex-grow-1 ${tab === 'signup' ? 'bg-white shadow-sm' : ''}`} style={{ border: 'none', fontWeight: 600 }} onClick={() => setTab('signup')}>Register</button>
         </div>

         <form onSubmit={handleSubmit}>
            {tab === 'signup' && (
              <>
                 <div className="d-flex gap-2 mb-4">
                   <button type="button" className="btn flex-grow-1 py-2" style={{ border: type === 'customer' ? '2px solid var(--terracotta)' : '2px solid var(--border)', background: type==='customer' ? 'var(--terracotta-pale)' : 'white', color: type==='customer'?'var(--terracotta)':'var(--ink)' }} onClick={() => setType('customer')}>🛍 Customer</button>
                   <button type="button" className="btn flex-grow-1 py-2" style={{ border: type === 'artist' ? '2px solid var(--sage)' : '2px solid var(--border)', background: type==='artist' ? 'var(--sage-pale)' : 'white', color: type==='artist'?'var(--sage)':'var(--ink)' }} onClick={() => setType('artist')}>🎨 Artist</button>
                 </div>
                 <div className="mb-3">
                   <label className="form-label" style={{ fontSize: '0.85rem', fontWeight: 600 }}>Full Name or Studio Name</label>
                   <input type="text" className="form-control" value={name} onChange={e => setName(e.target.value)} required />
                 </div>
              </>
            )}

            <div className="mb-3">
              <label className="form-label" style={{ fontSize: '0.85rem', fontWeight: 600 }}>Email address</label>
              <input type="email" className="form-control" placeholder="your@email.com" required />
            </div>

            <div className="mb-4">
              <label className="form-label" style={{ fontSize: '0.85rem', fontWeight: 600 }}>Password</label>
              <input type="password" className="form-control" placeholder="••••••••" required />
            </div>

            <button type="submit" className="btn btn-primary w-100 py-3" style={{ fontSize: '1.05rem', borderRadius: '12px' }}>
               {tab === 'login' ? 'Sign In' : (type === 'artist' ? 'Apply as Artist' : 'Create Account')}
            </button>
         </form>
         
         <p className="text-center mt-4 mb-0" style={{ fontSize: '0.75rem', color: 'var(--ink-light)' }}>
            By continuing, you agree to ArtVault's Terms of Service and Privacy Policy.
         </p>
      </div>
    </div>
  );
}
