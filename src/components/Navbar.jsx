import React from 'react';
import { Link } from 'react-router-dom';
import { FiShoppingCart, FiSearch, FiUser, FiLogOut, FiSettings } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { cartCount } = useCart();
  const { user, logout } = useAuth();
  const [dropdown, setDropdown] = React.useState(false);
  return (
    <nav style={{ position: 'sticky', top: 0, zIndex: 100, background: 'rgba(250,247,242,0.95)', backdropFilter: 'blur(12px)', borderBottom: '1px solid var(--border)', height: '68px', padding: '0 2rem' }} className="d-flex align-items-center justify-content-between">
      <Link to="/" style={{ fontFamily: 'Playfair Display', fontSize: '1.6rem', fontWeight: 700, color: 'var(--ink)' }}>
        Art<span style={{ color: 'var(--terracotta)' }}>Vault</span>
      </Link>
      <div className="d-none d-md-flex gap-4 align-items-center">
        <Link to="/explore" style={{ fontWeight: 500, color: 'var(--ink)' }}>Explore Gallery</Link>
      </div>
      <div className="d-flex gap-3 align-items-center">
        <Link to="/cart" className="cart-btn d-flex align-items-center gap-2" style={{ padding: '6px 14px', border: '1.5px solid var(--border-strong)', borderRadius: '50px', textDecoration: 'none', color: 'var(--ink)' }}>
          <FiShoppingCart /> Cart 
          {cartCount > 0 && <span style={{ background: 'var(--terracotta)', color: 'white', padding: '2px 8px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 600 }}>{cartCount}</span>}
        </Link>
        
        {user ? (
          <div style={{ position: 'relative' }}>
             <button onClick={() => setDropdown(!dropdown)} style={{ background: 'var(--sage)', color: 'white', border: 'none', borderRadius: '50px', padding: '6px 16px', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600 }}>
                <FiUser /> {user.name.split(' ')[0]}
             </button>
             {dropdown && (
                <div style={{ position: 'absolute', top: '120%', right: 0, width: '200px', background: 'white', borderRadius: '16px', boxShadow: 'var(--shadow-lg)', border: '1px solid var(--border)', padding: '8px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                   {user.role === 'artist' ? (
                     <Link to="/dashboard" onClick={() => setDropdown(false)} className="btn btn-sm text-start w-100" style={{ padding: '10px 12px' }}>📊 Dashboard</Link>
                   ) : (
                     <Link to="/account" onClick={() => setDropdown(false)} className="btn btn-sm text-start w-100" style={{ padding: '10px 12px' }}>👤 My Account</Link>
                   )}
                   <div style={{ height: '1px', background: 'var(--border)' }} className="my-1"></div>
                   <button onClick={() => { setDropdown(false); logout(); }} className="btn btn-sm text-start w-100 text-danger" style={{ padding: '10px 12px' }}><FiLogOut /> Sign Out</button>
                </div>
             )}
          </div>
        ) : (
          <Link to="/auth" className="btn btn-primary" style={{ padding: '8px 20px', borderRadius: '50px' }}>Sign In</Link>
        )}
      </div>
    </nav>
  );
}
