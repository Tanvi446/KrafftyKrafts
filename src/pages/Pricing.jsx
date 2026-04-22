import React from 'react';
import { FiCheck } from 'react-icons/fi';

export default function Pricing() {
  return (
    <div className="container py-5">
      <div className="text-center mb-5 pb-3">
        <div style={{ fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--terracotta)', fontWeight: 600 }} className="mb-2">For Artists</div>
        <h1 style={{ fontFamily: 'Playfair Display', fontSize: '3rem', fontWeight: 700, color: 'var(--ink)' }} className="mb-4">Pricing Built Around <em style={{ color: 'var(--terracotta)', fontStyle: 'italic' }}>You</em></h1>
        <p className="serif mx-auto" style={{ fontSize: '1.3rem', color: 'var(--ink-light)', maxWidth: '600px' }}>
          Start for free, grow at your pace. Our commission-first model means you only pay when you earn.
        </p>
      </div>

      <div className="row g-4 justify-content-center mb-5 pb-5">
        <div className="col-lg-4 col-md-6">
          <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: '24px', padding: '2.5rem', height: '100%', position: 'relative' }}>
            <h3 style={{ fontWeight: 700 }}>Starter</h3>
            <div style={{ fontSize: '2.5rem', fontWeight: 700, fontFamily: 'Playfair Display', color: 'var(--terracotta)' }} className="my-3">₹0</div>
            <div style={{ color: 'var(--ink-light)', fontSize: '0.9rem' }} className="mb-4 pb-4 border-bottom">First 3 months · Only pay on sales</div>
            
            <div className="d-flex flex-column gap-3 mb-5">
              <div className="d-flex align-items-center gap-2"><FiCheck color="var(--sage)" /> Up to 10 product listings</div>
              <div className="d-flex align-items-center gap-2"><FiCheck color="var(--sage)" /> 5% platform fee per sale</div>
              <div className="d-flex align-items-center gap-2"><FiCheck color="var(--sage)" /> Public artist profile</div>
              <div className="d-flex align-items-center gap-2"><FiCheck color="var(--sage)" /> Basic sales analytics</div>
              <div className="d-flex align-items-center gap-2 text-muted" style={{ opacity: 0.5 }}><FiCheck /> Priority ranking</div>
            </div>
            
            <button className="btn btn-outline w-100 py-3" style={{ position: 'absolute', bottom: '2.5rem', width: 'calc(100% - 5rem)' }}>Start for Free</button>
          </div>
        </div>
        
        <div className="col-lg-4 col-md-6">
          <div style={{ background: 'white', border: '2px solid var(--terracotta)', borderRadius: '24px', padding: '2.5rem', height: '100%', position: 'relative', boxShadow: 'var(--shadow-lg)', transform: 'translateY(-10px)' }}>
            <div style={{ position: 'absolute', top: '-15px', left: '50%', transform: 'translateX(-50%)', background: 'var(--terracotta)', color: 'white', padding: '6px 16px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 600 }}>Most Popular</div>
            <h3 style={{ fontWeight: 700 }}>Pro</h3>
            <div style={{ fontSize: '2.5rem', fontWeight: 700, fontFamily: 'Playfair Display', color: 'var(--terracotta)' }} className="my-3">₹599</div>
            <div style={{ color: 'var(--ink-light)', fontSize: '0.9rem' }} className="mb-4 pb-4 border-bottom">per quarter · No commission</div>
            
            <div className="d-flex flex-column gap-3 mb-5 pb-4">
              <div className="d-flex align-items-center gap-2"><FiCheck color="var(--sage)" /> Unlimited listings</div>
              <div className="d-flex align-items-center gap-2"><FiCheck color="var(--sage)" /> <strong>Zero sales commission</strong></div>
              <div className="d-flex align-items-center gap-2"><FiCheck color="var(--sage)" /> Full analytics + insights</div>
              <div className="d-flex align-items-center gap-2"><FiCheck color="var(--sage)" /> Priority search placement</div>
              <div className="d-flex align-items-center gap-2"><FiCheck color="var(--sage)" /> "Verified Artist" badge</div>
            </div>
            
            <button className="btn btn-primary w-100 py-3" style={{ position: 'absolute', bottom: '2.5rem', width: 'calc(100% - 5rem)', fontSize: '1.05rem' }}>Start Pro Plan</button>
          </div>
        </div>

        <div className="col-lg-4 col-md-6">
          <div style={{ background: 'var(--ink)', color: 'white', border: '1px solid var(--ink)', borderRadius: '24px', padding: '2.5rem', height: '100%', position: 'relative' }}>
            <h3 style={{ fontWeight: 700 }}>Studio</h3>
            <div style={{ fontSize: '2.5rem', fontWeight: 700, fontFamily: 'Playfair Display', color: 'var(--gold)' }} className="my-3">₹1,799</div>
            <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem' }} className="mb-4 pb-4 border-bottom border-secondary">per year · Best value</div>
            
            <div className="d-flex flex-column gap-3 mb-5">
              <div className="d-flex align-items-center gap-2"><FiCheck color="var(--gold)" /> Everything in Pro</div>
              <div className="d-flex align-items-center gap-2"><FiCheck color="var(--gold)" /> Custom artist storefront URL</div>
              <div className="d-flex align-items-center gap-2"><FiCheck color="var(--gold)" /> Featured in newsletters</div>
              <div className="d-flex align-items-center gap-2"><FiCheck color="var(--gold)" /> Dedicated support manager</div>
            </div>
            
            <button className="btn w-100 py-3" style={{ position: 'absolute', bottom: '2.5rem', width: 'calc(100% - 5rem)', background: 'var(--gold)', color: 'var(--ink)', fontWeight: 600 }}>Go Studio</button>
          </div>
        </div>
      </div>
    </div>
  );
}
