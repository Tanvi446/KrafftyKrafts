import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CATEGORIES, PRODUCTS } from '../data';
import ProductCard from '../components/ProductCard';
import { FiArrowRight, FiSearch, FiStar } from 'react-icons/fi';

export default function Home() {
  const [howTab, setHowTab] = useState('buyer');
  const navigate = useNavigate();

  return (
    <div>
      {/* PREMIUM HERO SECTION */}
      <section className="container-fluid px-0 position-relative overflow-hidden" style={{ background: 'var(--cream)', minHeight: '90vh', display: 'flex', alignItems: 'center' }}>
        {/* Subtle decorative background circles */}
        <div style={{ position: 'absolute', top: '-10%', right: '-5%', width: '50vw', height: '50vw', background: 'radial-gradient(circle, var(--terracotta-pale) 0%, transparent 70%)', opacity: 0.6, zIndex: 0 }} />
        <div style={{ position: 'absolute', bottom: '-20%', left: '-10%', width: '40vw', height: '40vw', background: 'radial-gradient(circle, var(--sage-pale) 0%, transparent 70%)', opacity: 0.6, zIndex: 0 }} />
        
        <div className="container position-relative" style={{ zIndex: 1 }}>
          <div className="row align-items-center g-5">
            <div className="col-lg-6 py-5">
              <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, ease: 'easeOut' }}>
                <div style={{ background: 'rgba(255,255,255,0.6)', backdropFilter: 'blur(10px)', color: 'var(--terracotta)', padding: '8px 16px', borderRadius: '30px', fontSize: '0.8rem', width: 'fit-content', fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase', border: '1px solid var(--border)' }} className="mb-4 shadow-sm">
                  ✦ India's Premium Art Marketplace
                </div>
                <h1 style={{ fontFamily: 'Playfair Display', fontSize: 'clamp(3rem, 6vw, 5rem)', fontWeight: 700, lineHeight: 1.1, color: 'var(--ink)' }} className="mb-4">
                  Where <em style={{ color: 'var(--terracotta)', fontStyle: 'italic' }}>Art</em><br />Finds Its<br />True Home
                </h1>
                <p className="serif mb-5" style={{ fontSize: '1.4rem', color: 'var(--ink-light)', maxWidth: '480px', lineHeight: 1.6 }}>
                  A curated marketplace connecting passionate artists with art lovers across India. Discover handmade paintings, décor, and textiles straight from the creator's hands.
                </p>
                <div className="d-flex gap-4 flex-wrap mb-5">
                  <button onClick={() => navigate('/explore')} className="btn btn-primary px-5 py-3" style={{ fontSize: '1.1rem' }}>Explore Gallery <FiArrowRight className="ms-2" /></button>
                  <button onClick={() => navigate('/pricing')} className="btn btn-outline px-5 py-3" style={{ fontSize: '1.1rem' }}>Sell Your Art</button>
                </div>
                
                <div className="d-flex gap-5 align-items-center">
                  <div><h3 style={{ margin: 0, fontWeight: 700, fontSize: '2rem' }}>1.2K+</h3><span style={{ fontSize: '0.85rem', color: 'var(--ink-light)', fontWeight: 600 }}>Artists</span></div>
                  <div><h3 style={{ margin: 0, fontWeight: 700, fontSize: '2rem' }}>8K+</h3><span style={{ fontSize: '0.85rem', color: 'var(--ink-light)', fontWeight: 600 }}>Artworks</span></div>
                  <div className="d-flex gap-2">
                     <img src="https://ui-avatars.com/api/?name=Aarti&background=B94C24&color=fff&rounded=true" width="40" height="40" alt="avatar" style={{ border: '2px solid white', borderRadius: '50%' }} />
                     <img src="https://ui-avatars.com/api/?name=Rakesh&background=4E6346&color=fff&rounded=true" width="40" height="40" alt="avatar" style={{ border: '2px solid white', borderRadius: '50%', marginLeft: '-15px' }} />
                     <img src="https://ui-avatars.com/api/?name=Sneha&background=A88623&color=fff&rounded=true" width="40" height="40" alt="avatar" style={{ border: '2px solid white', borderRadius: '50%', marginLeft: '-15px' }} />
                  </div>
                </div>
              </motion.div>
            </div>
            
            <div className="col-lg-6 d-none d-lg-block">
              {/* Masonry Collage Grid */}
              <div className="d-flex gap-4" style={{ height: '600px' }}>
                 <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.2 }} className="d-flex flex-column gap-4" style={{ width: '50%', marginTop: '40px' }}>
                    <div style={{ height: '320px', borderRadius: '30px', overflow: 'hidden', boxShadow: 'var(--shadow-lg)' }}>
                       <img src="/monsoon.png" alt="Art" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <div style={{ height: '240px', borderRadius: '30px', overflow: 'hidden', boxShadow: 'var(--shadow)' }}>
                       <img src="/pottery.png" alt="Art" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                 </motion.div>
                 <motion.div initial={{ opacity: 0, y: -50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.4 }} className="d-flex flex-column gap-4" style={{ width: '50%' }}>
                    <div style={{ height: '240px', borderRadius: '30px', overflow: 'hidden', boxShadow: 'var(--shadow)' }}>
                       <img src="/madhubani.png" alt="Art" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <div style={{ height: '360px', borderRadius: '30px', overflow: 'hidden', boxShadow: 'var(--shadow-lg)' }}>
                       <img src="/monsoon.png" alt="Art" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                 </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="container py-5 mt-4">
        <div className="d-flex justify-content-between align-items-center mb-5">
          <h2 className="section-title m-0">Curated Collections</h2>
          <Link to="/explore" className="btn btn-outline">View All Categories</Link>
        </div>
        <div className="row g-4">
          {CATEGORIES.map((cat, i) => (
             <div className="col-6 col-md-4 col-lg-2" key={i}>
                <motion.div whileHover={{ y: -8, boxShadow: 'var(--shadow-lg)' }} onClick={() => navigate('/explore')} className="glass-card text-center p-4" style={{ borderRadius: '24px', cursor: 'pointer', transition: 'all 0.3s' }}>
                  <div style={{ fontSize: '2.5rem', marginBottom: '15px' }}>{cat.icon}</div>
                  <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--ink)' }}>{cat.name}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--ink-light)', marginTop: '4px' }}>{cat.count} listings</div>
                </motion.div>
             </div>
          ))}
        </div>
      </section>

      {/* FEATURED ARTWORKS */}
      <section className="container py-5 mt-4">
        <div className="d-flex justify-content-between align-items-center mb-5">
          <h2 className="section-title m-0">Trending Masterpieces</h2>
          <Link to="/explore" className="btn btn-outline d-none d-md-block">Browse Gallery</Link>
        </div>
        <div className="row g-4">
          {PRODUCTS.slice(0, 4).map(p => (
            <div className="col-12 col-md-6 col-lg-3" key={p.id}>
              <ProductCard p={p} />
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="container py-5 mt-5">
        <div style={{ background: 'white', borderRadius: '40px', padding: '5rem 3rem', boxShadow: 'var(--shadow)', border: '1px solid var(--border)' }}>
          <div className="text-center mb-5">
            <h2 className="section-title mb-3">How ArtVault Works</h2>
            <p className="serif mx-auto" style={{ fontSize: '1.3rem', color: 'var(--ink-light)', maxWidth: '500px' }}>
              Designed intuitively, whether you're here to discover rare art or share your masterful creations with the world.
            </p>
          </div>

          <div className="d-flex justify-content-center mb-5">
            <div style={{ background: 'var(--cream)', padding: '8px', borderRadius: '50px', display: 'flex', gap: '8px' }}>
              <button className={`btn rounded-pill px-5 py-2 ${howTab==='buyer' ? 'btn-primary' : ''}`} style={{ fontWeight: 600, border: 'none', background: howTab==='buyer' ? 'var(--terracotta)' : 'transparent', color: howTab==='buyer' ? 'white' : 'var(--ink)' }} onClick={() => setHowTab('buyer')}>For Buyers</button>
              <button className={`btn rounded-pill px-5 py-2 ${howTab==='artist' ? 'btn-primary' : ''}`} style={{ fontWeight: 600, border: 'none', background: howTab==='artist' ? 'var(--terracotta)' : 'transparent', color: howTab==='artist' ? 'white' : 'var(--ink)' }} onClick={() => setHowTab('artist')}>For Artists</button>
            </div>
          </div>

          <div className="row g-5 text-center px-lg-5">
            {howTab === 'buyer' ? (
              <>
                <div className="col-md-3"><motion.div whileHover={{y:-10}}><div style={{fontSize:'3rem', marginBottom:'20px', background:'var(--cream)', width:'80px', height:'80px', borderRadius:'50%', margin:'0 auto', display:'flex', alignItems:'center', justifyContent:'center'}}>🔍</div><h4 style={{fontWeight:700}} className="mb-3">Discover</h4><p style={{fontSize:'0.95rem', color:'var(--ink-light)', lineHeight:1.6}}>Browse thousands of handmade artworks across diverse cultural categories.</p></motion.div></div>
                <div className="col-md-3"><motion.div whileHover={{y:-10}}><div style={{fontSize:'3rem', marginBottom:'20px', background:'var(--cream)', width:'80px', height:'80px', borderRadius:'50%', margin:'0 auto', display:'flex', alignItems:'center', justifyContent:'center'}}>❤️</div><h4 style={{fontWeight:700}} className="mb-3">Collect</h4><p style={{fontSize:'0.95rem', color:'var(--ink-light)', lineHeight:1.6}}>Wishlist pieces you love and curate your own digital dream gallery.</p></motion.div></div>
                <div className="col-md-3"><motion.div whileHover={{y:-10}}><div style={{fontSize:'3rem', marginBottom:'20px', background:'var(--cream)', width:'80px', height:'80px', borderRadius:'50%', margin:'0 auto', display:'flex', alignItems:'center', justifyContent:'center'}}>🛒</div><h4 style={{fontWeight:700}} className="mb-3">Transact</h4><p style={{fontSize:'0.95rem', color:'var(--ink-light)', lineHeight:1.6}}>Secure, swift checkouts. Packaged carefully & shipped directly to you.</p></motion.div></div>
                <div className="col-md-3"><motion.div whileHover={{y:-10}}><div style={{fontSize:'3rem', marginBottom:'20px', background:'var(--cream)', width:'80px', height:'80px', borderRadius:'50%', margin:'0 auto', display:'flex', alignItems:'center', justifyContent:'center'}}>🌟</div><h4 style={{fontWeight:700}} className="mb-3">Support</h4><p style={{fontSize:'0.95rem', color:'var(--ink-light)', lineHeight:1.6}}>Every purchase directly supports an independent Indian artisan's livelihood.</p></motion.div></div>
              </>
            ) : (
              <>
                <div className="col-md-3"><motion.div whileHover={{y:-10}}><div style={{fontSize:'3rem', marginBottom:'20px', background:'var(--sage-pale)', width:'80px', height:'80px', borderRadius:'50%', margin:'0 auto', display:'flex', alignItems:'center', justifyContent:'center'}}>✍️</div><h4 style={{fontWeight:700}} className="mb-3">Sign Up Free</h4><p style={{fontSize:'0.95rem', color:'var(--ink-light)', lineHeight:1.6}}>Create your artist portfolio in minutes with zero complicated setup.</p></motion.div></div>
                <div className="col-md-3"><motion.div whileHover={{y:-10}}><div style={{fontSize:'3rem', marginBottom:'20px', background:'var(--sage-pale)', width:'80px', height:'80px', borderRadius:'50%', margin:'0 auto', display:'flex', alignItems:'center', justifyContent:'center'}}>🖼</div><h4 style={{fontWeight:700}} className="mb-3">List Art</h4><p style={{fontSize:'0.95rem', color:'var(--ink-light)', lineHeight:1.6}}>Upload stunning photos, set your price, and tell the story of your craft.</p></motion.div></div>
                <div className="col-md-3"><motion.div whileHover={{y:-10}}><div style={{fontSize:'3rem', marginBottom:'20px', background:'var(--sage-pale)', width:'80px', height:'80px', borderRadius:'50%', margin:'0 auto', display:'flex', alignItems:'center', justifyContent:'center'}}>💸</div><h4 style={{fontWeight:700}} className="mb-3">Earn Well</h4><p style={{fontSize:'0.95rem', color:'var(--ink-light)', lineHeight:1.6}}>Pay only an industry-low 5% commission on your sales to start.</p></motion.div></div>
                <div className="col-md-3"><motion.div whileHover={{y:-10}}><div style={{fontSize:'3rem', marginBottom:'20px', background:'var(--sage-pale)', width:'80px', height:'80px', borderRadius:'50%', margin:'0 auto', display:'flex', alignItems:'center', justifyContent:'center'}}>📈</div><h4 style={{fontWeight:700}} className="mb-3">Grow</h4><p style={{fontSize:'0.95rem', color:'var(--ink-light)', lineHeight:1.6}}>Utilize dashboard analytics to understand your audience and trends.</p></motion.div></div>
              </>
            )}
          </div>
        </div>
      </section>
      
      <div className="pb-5"></div>
    </div>
  );
}
