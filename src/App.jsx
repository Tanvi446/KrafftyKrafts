import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/Home';
import Explore from './pages/Explore';
import ProductDetail from './pages/ProductDetail';
import Dashboard from './pages/Dashboard';
import Pricing from './pages/Pricing';
import Cart from './pages/Cart';
import Auth from './pages/Auth';
import ArtistProfile from './pages/ArtistProfile';
import CustomerAccount from './pages/CustomerAccount';

function App() {
  return (
    <Router>
      <Navbar />
      <div style={{ minHeight: 'calc(100vh - 68px)' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/artist/:id" element={<ArtistProfile />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/account" element={<CustomerAccount />} />
        </Routes>
      </div>
      <Footer />
    </Router>
  );
}

export default App;
