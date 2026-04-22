import React, { useState } from 'react';
import { PRODUCTS } from '../data';
import ProductCard from '../components/ProductCard';

export default function ArtistProfile() {
  const artistProducts = PRODUCTS.filter(p => p.artist === 'Priya Sharma');

  return (
    <div>
      <div style={{ height: '300px', background: 'var(--sage-pale)', position: 'relative' }}>
         <div className="container h-100 d-flex align-items-end pb-4">
            <div className="d-flex align-items-end gap-4" style={{ transform: 'translateY(50%)' }}>
               <div style={{ width: '120px', height: '120px', background: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem', fontWeight: 700, color: 'var(--sage)', border: '4px solid white', boxShadow: 'var(--shadow)' }}>PS</div>
               <div style={{ background: 'white', padding: '15px 30px', borderRadius: '16px', boxShadow: 'var(--shadow)', marginBottom: '10px' }}>
                  <h1 style={{ fontFamily: 'Playfair Display', fontSize: '2rem', margin: 0 }}>Priya Sharma</h1>
                  <div style={{ color: 'var(--ink-light)', fontSize: '0.9rem' }}>Member since 2023 · Jaipur, Rajasthan</div>
               </div>
            </div>
         </div>
      </div>

      <div className="container py-5 mt-5">
         <div className="row mt-4">
            <div className="col-md-3">
               <div className="mb-4">
                 <h5 style={{ fontWeight: 700 }}>About</h5>
                 <p style={{ color: 'var(--ink-light)', fontSize: '0.9rem', lineHeight: 1.6 }}>Contemporary landscape artist specializing in acrylics and mixed media. I try to capture the fleeting moments of nature's beauty.</p>
               </div>
               
               <div className="mb-4">
                 <h5 style={{ fontWeight: 700 }}>Stats</h5>
                 <div className="d-flex flex-column gap-2" style={{ color: 'var(--ink-light)', fontSize: '0.9rem' }}>
                    <div><strong>24</strong> Artworks Sold</div>
                    <div><strong>4.8/5</strong> Overall Rating</div>
                    <div><strong>100%</strong> Response Rate</div>
                 </div>
               </div>
               
               <button className="btn w-100 py-2" style={{ border: '2px solid var(--terracotta)', color: 'var(--terracotta)', fontWeight: 600, borderRadius: '12px' }}>Follow Artist</button>
            </div>
            
            <div className="col-md-9 ps-md-5">
               <h3 className="section-title mb-4">Portfolio</h3>
               <div className="row g-4">
                 {artistProducts.length > 0 ? (
                    artistProducts.map(p => (
                      <div className="col-md-6 col-lg-4" key={p.id}><ProductCard p={p} /></div>
                    ))
                 ) : (
                    PRODUCTS.slice(0, 3).map((p, i) => <div className="col-md-6 col-lg-4" key={p.id}><ProductCard p={{...p, artist: 'Priya Sharma'}} /></div>)
                 )}
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}
