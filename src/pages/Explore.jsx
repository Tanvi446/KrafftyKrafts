import React, { useState } from 'react';
import { PRODUCTS, CATEGORIES } from '../data';
import ProductCard from '../components/ProductCard';
import { FiSearch, FiFilter } from 'react-icons/fi';

export default function Explore() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCat, setActiveCat] = useState('All');
  const [maxPrice, setMaxPrice] = useState(30000);
  const [sortBy, setSortBy] = useState('featured');

  let filteredProducts = PRODUCTS.filter(p => {
    const matchCat = activeCat === 'All' || p.category === activeCat;
    const matchSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.artist.toLowerCase().includes(searchTerm.toLowerCase());
    const matchPrice = p.price <= maxPrice;
    return matchCat && matchSearch && matchPrice;
  });

  if (sortBy === 'price-low') filteredProducts.sort((a,b) => a.price - b.price);
  if (sortBy === 'price-high') filteredProducts.sort((a,b) => b.price - a.price);
  if (sortBy === 'rating') filteredProducts.sort((a,b) => b.rating - a.rating);

  return (
    <div className="container py-5" style={{ minHeight: '80vh' }}>
      <div className="row mb-5">
        <div className="col-12 text-center">
          <h1 className="section-title mb-3">Explore Gallery</h1>
        </div>
      </div>

      <div className="row g-5">
         {/* SIDEBAR FILTERS */}
         <div className="col-lg-3">
             <div style={{ position: 'sticky', top: '100px', background: 'white', borderRadius: '16px', padding: '1.5rem', border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)' }}>
                
                <h5 style={{ fontWeight: 700 }} className="mb-4 d-flex align-items-center gap-2"><FiFilter /> Filters</h5>
                
                <div className="mb-4">
                  <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--ink-light)', textTransform: 'uppercase' }} className="mb-3">Search</div>
                  <div className="position-relative d-flex align-items-center">
                     <FiSearch style={{ position: 'absolute', left: '15px', color: 'var(--ink-light)' }} />
                     <input 
                       type="text" 
                       className="form-control py-2" 
                       style={{ paddingLeft: '40px', borderRadius: '8px', fontSize: '0.9rem' }} 
                       placeholder="Find artwork..." 
                       value={searchTerm}
                       onChange={e => setSearchTerm(e.target.value)}
                     />
                  </div>
                </div>

                <div className="mb-4">
                  <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--ink-light)', textTransform: 'uppercase' }} className="mb-3">Categories</div>
                  <div className="d-flex flex-column gap-2">
                     <button className={`btn text-start px-3 py-2 w-100 ${activeCat === 'All' ? 'bg-primary text-white' : ''}`} style={activeCat !== 'All' ? { background: 'var(--cream)', color: 'var(--ink)', border: 'none', borderRadius: '8px', fontSize: '0.9rem', fontWeight: 500 } : { borderRadius: '8px', fontSize: '0.9rem', fontWeight: 600 }} onClick={() => setActiveCat('All')}>All Categories</button>
                     {CATEGORIES.map(c => (
                       <button key={c.name} className={`btn text-start px-3 py-2 w-100 ${activeCat === c.name ? 'bg-primary text-white' : ''}`} style={activeCat !== c.name ? { background: 'var(--cream)', color: 'var(--ink)', border: 'none', borderRadius: '8px', fontSize: '0.9rem', fontWeight: 500 } : { borderRadius: '8px', fontSize: '0.9rem', fontWeight: 600 }} onClick={() => setActiveCat(c.name)}>
                          {c.icon} {c.name}
                       </button>
                     ))}
                  </div>
                </div>

                <div className="mb-4">
                   <div className="d-flex justify-content-between align-items-center mb-2">
                      <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--ink-light)', textTransform: 'uppercase' }}>Max Price</div>
                      <div style={{ fontWeight: 600, color: 'var(--terracotta)' }}>₹{maxPrice.toLocaleString()}</div>
                   </div>
                   <input type="range" className="form-range" min="500" max="30000" step="500" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} />
                </div>
                
             </div>
         </div>

         {/* MAIN CONTENT */}
         <div className="col-lg-9">
            <div className="d-flex justify-content-between align-items-center mb-4 pb-3 border-bottom flex-wrap gap-3">
               <span style={{ fontWeight: 600, color: 'var(--ink-light)' }}>Showing {filteredProducts.length} artworks</span>
               
               <div className="d-flex align-items-center gap-2">
                  <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--ink)' }}>Sort by:</span>
                  <select className="form-select w-auto" value={sortBy} onChange={(e) => setSortBy(e.target.value)} style={{ borderRadius: '8px', cursor: 'pointer', border: '1px solid var(--border-strong)', fontSize: '0.9rem' }}>
                     <option value="featured">Featured</option>
                     <option value="price-low">Price: Low to High</option>
                     <option value="price-high">Price: High to Low</option>
                     <option value="rating">Top Rated</option>
                  </select>
               </div>
            </div>

            <div className="row g-4">
               {filteredProducts.length > 0 ? filteredProducts.map(p => (
                 <div className="col-12 col-md-6 col-lg-4" key={p.id}>
                   <ProductCard p={p} />
                 </div>
               )) : (
                 <div className="col-12 py-5 text-center text-muted" style={{ background: 'white', borderRadius: '16px', border: '1px dashed var(--border-strong)' }}>
                    <div style={{ fontSize: '3rem' }} className="mb-3">🎨</div>
                    <h5 className="mb-2" style={{ fontWeight: 600 }}>No artworks found</h5>
                    <p>Try adjusting your search or filters.</p>
                    <button className="btn btn-outline mt-3" onClick={() => { setActiveCat('All'); setMaxPrice(30000); setSearchTerm(''); }}>Clear all filters</button>
                 </div>
               )}
            </div>
         </div>
      </div>
    </div>
  );
}
