import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { PRODUCTS } from '../data';
import { FiTrendingUp, FiShoppingBag, FiEye, FiStar } from 'react-icons/fi';

const data = [
  { name: 'Mon', revenue: 4000 },
  { name: 'Tue', revenue: 3000 },
  { name: 'Wed', revenue: 5500 },
  { name: 'Thu', revenue: 2780 },
  { name: 'Fri', revenue: 8900 },
  { name: 'Sat', revenue: 12390 },
  { name: 'Sun', revenue: 7490 },
];

export default function Dashboard() {
  const [tab, setTab] = useState('overview');

  return (
    <div className="container-fluid px-0 h-100" style={{ display: 'flex', minHeight: 'calc(100vh - 68px)' }}>
       {/* SIDEBAR */}
       <div style={{ width: '280px', background: 'white', borderRight: '1px solid var(--border)', padding: '2rem 0' }}>
         <div className="px-4 mb-4 pb-4 border-bottom d-flex align-items-center gap-3">
           <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'var(--terracotta-pale)', color: 'var(--terracotta)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', fontWeight: 600 }}>RK</div>
           <div>
             <div style={{ fontWeight: 600, color: 'var(--ink)' }}>Rajesh Kumar</div>
             <div style={{ fontSize: '0.75rem', color: 'var(--sage)' }}>Pro Artist ✦</div>
           </div>
         </div>
         
         <div className="px-3">
           <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--ink-light)', padding: '0 1rem', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Menu</div>
           <button onClick={() => setTab('overview')} className="btn text-start w-100 mb-1" style={{ padding: '10px 16px', borderRadius: '8px', background: tab === 'overview' ? 'var(--cream)' : 'transparent', color: tab === 'overview' ? 'var(--terracotta)' : 'var(--ink)' }}>📊 Dashboard</button>
           <button onClick={() => setTab('listings')} className="btn text-start w-100 mb-1" style={{ padding: '10px 16px', borderRadius: '8px', background: tab === 'listings' ? 'var(--cream)' : 'transparent', color: tab === 'listings' ? 'var(--terracotta)' : 'var(--ink)' }}>🖼 My Listings</button>
           <button onClick={() => setTab('orders')} className="btn text-start w-100 mb-1" style={{ padding: '10px 16px', borderRadius: '8px', background: tab === 'orders' ? 'var(--cream)' : 'transparent', color: tab === 'orders' ? 'var(--terracotta)' : 'var(--ink)' }}>📦 Orders</button>
           <button onClick={() => setTab('profile')} className="btn text-start w-100 mb-1" style={{ padding: '10px 16px', borderRadius: '8px', background: tab === 'profile' ? 'var(--cream)' : 'transparent', color: tab === 'profile' ? 'var(--terracotta)' : 'var(--ink)' }}>👤 Profile Setting</button>
         </div>
       </div>

       {/* MAIN CONTENT */}
       <div style={{ flex: 1, padding: '3rem' }}>
         {tab === 'overview' && (
           <>
             <h2 className="section-title mb-1">Welcome back, Rajesh</h2>
             <p className="mb-5 text-muted">Here is what's happening with your store today.</p>
             
             <div className="row g-4 mb-5">
                {[
                  { title: 'Total Revenue', value: '₹44,060', icon: <FiTrendingUp />, color: 'var(--terracotta)' },
                  { title: 'Artworks Sold', value: '18', icon: <FiShoppingBag />, color: 'var(--sage)' },
                  { title: 'Profile Views', value: '1,204', icon: <FiEye />, color: 'var(--gold)' },
                  { title: 'Avg Rating', value: '4.8', icon: <FiStar />, color: 'var(--ink)' }
                ].map((stat, i) => (
                  <div className="col-md-3" key={i}>
                    <div style={{ background: 'white', padding: '1.5rem', borderRadius: '16px', border: '1px solid var(--border)', boxShadow: 'var(--shadow)' }}>
                      <div className="d-flex justify-content-between align-items-center mb-3">
                         <span style={{ fontSize: '0.85rem', color: 'var(--ink-light)', fontWeight: 600 }}>{stat.title}</span>
                         <span style={{ color: stat.color, background: 'var(--cream)', padding: '8px', borderRadius: '8px', display: 'flex' }}>{stat.icon}</span>
                      </div>
                      <div style={{ fontSize: '1.8rem', fontWeight: 700, fontFamily: 'Playfair Display', color: 'var(--ink)' }}>{stat.value}</div>
                    </div>
                  </div>
                ))}
             </div>

             <div style={{ background: 'white', padding: '2rem', borderRadius: '16px', border: '1px solid var(--border)', boxShadow: 'var(--shadow)' }}>
               <h5 style={{ fontWeight: 600, marginBottom: '2rem' }}>Revenue Analytics (Last 7 Days)</h5>
               <div style={{ width: '100%', height: '300px' }}>
                 <ResponsiveContainer>
                    <LineChart data={data}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-strong)" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} />
                      <YAxis axisLine={false} tickLine={false} tickFormatter={val => `₹${val/1000}k`} />
                      <Tooltip formatter={(value) => [`₹${value}`, "Revenue"]} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: 'var(--shadow-lg)' }} />
                      <Line type="monotone" dataKey="revenue" stroke="var(--terracotta)" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 8 }} />
                    </LineChart>
                 </ResponsiveContainer>
               </div>
             </div>
           </>
         )}

         {tab === 'listings' && (
           <>
             <div className="d-flex justify-content-between align-items-center mb-5">
               <h2 className="section-title m-0">My Artworks</h2>
               <button className="btn btn-primary">+ Add New Artwork</button>
             </div>
             <table className="table bg-white" style={{ borderRadius: '16px', overflow: 'hidden', border: '1px solid var(--border)' }}>
               <thead style={{ background: 'var(--cream)', fontSize: '0.85rem' }}>
                 <tr>
                   <th className="py-3 px-4 border-0">Image</th>
                   <th className="py-3 border-0">Title</th>
                   <th className="py-3 border-0">Price</th>
                   <th className="py-3 border-0">Category</th>
                   <th className="py-3 border-0">Status</th>
                 </tr>
               </thead>
               <tbody>
                 {PRODUCTS.slice(0,4).map(p => (
                   <tr key={p.id} style={{ verticalAlign: 'middle' }}>
                     <td className="px-4 py-3">
                       <div style={{ width: '60px', height: '60px', borderRadius: '12px', background: p.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', overflow: 'hidden', border: '1px solid var(--border)' }}>
                          {p.image_src ? <img src={p.image_src} style={{width:'100%', height:'100%', objectFit:'cover'}} alt="Art"/> : p.image}
                       </div>
                     </td>
                     <td style={{ fontWeight: 500 }}>{p.name}</td>
                     <td style={{ fontWeight: 600, color: 'var(--terracotta)' }}>₹{p.price}</td>
                     <td>{p.category}</td>
                     <td><span className="badge bg-success bg-opacity-10 text-success rounded-pill px-3 py-2">Active</span></td>
                   </tr>
                 ))}
               </tbody>
             </table>
           </>
         )}
         
         {tab === 'profile' && (
           <div style={{ maxWidth: '600px' }}>
              <h2 className="section-title mb-4">Edit Profile</h2>
              <div style={{ background: 'white', padding: '2rem', borderRadius: '16px', border: '1px solid var(--border)' }}>
                 <div className="mb-4">
                   <label className="form-label" style={{ fontWeight: 600, fontSize: '0.85rem' }}>Full Name</label>
                   <input type="text" className="form-control" defaultValue="Rajesh Kumar" />
                 </div>
                 <div className="mb-4">
                   <label className="form-label" style={{ fontWeight: 600, fontSize: '0.85rem' }}>Bio</label>
                   <textarea className="form-control" rows="4" defaultValue="Traditional Rajasthani miniature painter with 15 years of experience. My work celebrates the rich visual culture of Rajasthan."></textarea>
                 </div>
                 <div className="row mb-4">
                   <div className="col-md-6 mb-3 mb-md-0">
                     <label className="form-label" style={{ fontWeight: 600, fontSize: '0.85rem' }}>City / Origin</label>
                     <input type="text" className="form-control" defaultValue="Jaipur, Rajasthan" />
                   </div>
                   <div className="col-md-6">
                     <label className="form-label" style={{ fontWeight: 600, fontSize: '0.85rem' }}>Speciality / Medium</label>
                     <input type="text" className="form-control" defaultValue="Miniature Paintings" />
                   </div>
                 </div>
                 <button className="btn btn-primary" onClick={() => alert('Profile saved!')}>Save Changes</button>
              </div>
           </div>
         )}
         
         {tab === 'orders' && (
           <div>
             <h2 className="section-title mb-4">Recent Orders</h2>
             <div className="p-5 text-center" style={{ background: 'white', border: '1px solid var(--border)', borderRadius: '16px' }}>
                <h3 className="text-muted">No pending orders</h3>
                <p className="text-muted">Keep promoting your artworks!</p>
             </div>
           </div>
         )}
       </div>
    </div>
  );
}
