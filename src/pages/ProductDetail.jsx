import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { PRODUCTS } from '../data';
import { FiHeart, FiShoppingCart, FiStar, FiTruck, FiShield } from 'react-icons/fi';
import ProductCard from '../components/ProductCard';

export default function ProductDetail() {
  const { id } = useParams();
  const product = PRODUCTS.find(p => p.id === parseInt(id));

  if (!product) return <div className="container py-5 text-center"><h2>Product Not Found</h2></div>;

  const related = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <>
      <div style={{ background: 'white', borderBottom: '1px solid var(--border)' }}>
        <div className="container py-3">
           <Link to="/explore" style={{ fontSize: '0.85rem', color: 'var(--ink-light)', textDecoration: 'none' }}>← Back to Explore</Link>
        </div>
      </div>
      <div className="container py-5">
        <div className="row g-5">
          <div className="col-md-6">
            <div style={{ background: product.bg, height: '550px', borderRadius: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '8rem', border: '1px solid var(--border)', overflow: 'hidden', boxShadow: 'var(--shadow)' }}>
               {product.image_src ? <img src={product.image_src} alt={product.name} style={{width:'100%', height:'100%', objectFit:'cover'}}/> : product.image}
            </div>
            <div className="d-flex gap-3 mt-4">
              <div style={{ width: '80px', height: '80px', borderRadius: '16px', background: product.bg, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'2rem', border: '2px solid var(--terracotta)', overflow: 'hidden' }}>
                {product.image_src ? <img src={product.image_src} style={{width:'100%', height:'100%', objectFit:'cover'}}/> : product.image}
              </div>
            </div>
          </div>
          
          <div className="col-md-6">
            <div className="d-flex align-items-center gap-3 mb-4">
              <div style={{ width: '45px', height: '45px', borderRadius: '50%', background: 'var(--sage-pale)', color: 'var(--sage)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                {product.artist.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <Link to={`/artist/${product.artist}`} className="d-block" style={{ fontWeight: 600, color: 'var(--sage)' }}>{product.artist}</Link>
                <div style={{ fontSize: '0.75rem', color: 'var(--ink-light)' }}>Verified Artist ✦</div>
              </div>
            </div>
            
            <h1 style={{ fontFamily: 'Playfair Display', fontSize: '2.5rem', fontWeight: 700 }} className="mb-2">{product.name}</h1>
            <p style={{ color: 'var(--ink-light)', fontSize: '0.9rem' }} className="mb-4">{product.medium} · {product.category}</p>
            
            <div className="d-flex align-items-center gap-3 mb-4">
              <h2 style={{ fontFamily: 'Playfair Display', color: 'var(--terracotta)', fontWeight: 700, margin: 0 }}>₹{product.price.toLocaleString('en-IN')}</h2>
              <div style={{ background: '#FFF0F3', color: '#D41539', padding: '4px 10px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 600 }}>Limited Stock</div>
            </div>
            
            <p className="serif mb-4" style={{ fontSize: '1.2rem', lineHeight: 1.7, color: 'var(--ink-light)' }}>
              {product.desc}
            </p>
            
            <div className="d-flex gap-3 mb-5 mt-5">
               <button className="btn btn-primary flex-grow-1 py-3 shadow" style={{ fontSize: '1.1rem' }} onClick={() => alert('Added ' + product.name + ' to cart!')}><FiShoppingCart className="me-2"/> Add to Cart</button>
               <button className="btn btn-outline" style={{ padding: '0 24px', fontSize: '1.5rem' }} onClick={() => alert('Saved to wishlist!')}><FiHeart /></button>
            </div>
            
            <div className="p-4" style={{ background: 'var(--sage-pale)', borderRadius: '12px' }}>
              <div className="d-flex align-items-center gap-3 mb-3 text-success">
                 <FiShield size={20} />
                 <span style={{ fontSize: '0.9rem', fontWeight: 500, color: 'var(--sage)' }}>Original Handmade Artwork · Authenticity Guaranteed</span>
              </div>
              <div className="d-flex align-items-center gap-3 text-success">
                 <FiTruck size={20} />
                 <span style={{ fontSize: '0.9rem', fontWeight: 500, color: 'var(--sage)' }}>Ships securely across India in 3-5 days</span>
              </div>
            </div>
          </div>
        </div>
        
        {related.length > 0 && (
          <div className="mt-5 pt-5 border-top">
            <h3 className="section-title mb-4">More from this Category</h3>
            <div className="row g-4">
              {related.map(p => (
                <div className="col-12 col-md-3" key={p.id}><ProductCard p={p} /></div>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
