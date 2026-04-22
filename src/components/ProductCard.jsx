import React from 'react';
import { Link } from 'react-router-dom';
import { FiHeart, FiShoppingCart } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';

export default function ProductCard({ p }) {
  const { addToCart, showToast } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.5, type: 'spring' }}
      className="glass-card"
      style={{
        borderRadius: '24px',
        overflow: 'hidden',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        position: 'relative'
      }}
    >
      <Link to={`/product/${p.id}`} className="text-decoration-none" style={{ color: 'inherit' }}>
        <div style={{
          height: '280px',
          background: p.bg,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {p.image_src ? (
             <motion.img 
               whileHover={{ scale: 1.05 }} 
               transition={{ duration: 0.6 }}
               src={p.image_src} 
               style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
               alt={p.name} 
             />
          ) : (
             <span style={{ fontSize: '4rem' }}>{p.image}</span>
          )}
          
          {p.badge && (
            <div style={{
              position: 'absolute',
              top: '16px',
              left: '16px',
              background: 'var(--terracotta)',
              color: 'white',
              fontSize: '0.7rem',
              fontWeight: 600,
              padding: '6px 14px',
              borderRadius: '20px',
              boxShadow: '0 4px 10px rgba(0,0,0,0.2)'
            }}>
              {p.badge}
            </div>
          )}
          <button 
            style={{
              position: 'absolute',
              top: '16px',
              right: '16px',
              background: 'rgba(255,255,255,0.9)',
              border: 'none',
              borderRadius: '50%',
              width: '38px',
              height: '38px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
              transition: 'transform 0.2s'
            }}
            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
            onClick={(e) => { e.preventDefault(); toggleFavorite(p); showToast(isFavorite(p.id) ? 'Removed from wishlist' : 'Added to wishlist!'); }}
          >
            <FiHeart color="var(--terracotta)" fill={isFavorite(p.id) ? 'var(--terracotta)' : 'transparent'} />
          </button>
        </div>
        
        <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--sage)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{p.artist}</div>
          <div style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--ink)', flex: 1, marginTop: '8px', lineHeight: 1.3 }}>{p.name}</div>
          <div className="d-flex align-items-center justify-content-between mt-4">
            <div style={{ fontFamily: 'Playfair Display', fontSize: '1.4rem', fontWeight: 700 }}>
              ₹{p.price.toLocaleString('en-IN')}
            </div>
            <button 
              className="btn btn-primary"
              style={{
                borderRadius: '50px',
                padding: '8px 16px',
                fontSize: '0.9rem',
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}
              onClick={(e) => { e.preventDefault(); addToCart(p); }}
            >
              <FiShoppingCart /> Add
            </button>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
