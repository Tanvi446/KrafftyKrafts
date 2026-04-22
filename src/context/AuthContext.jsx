import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  // Check localStorage for simplicity, default to null (logged out)
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('artvault_user');
    return saved ? JSON.parse(saved) : null; 
  });

  // Example user: { name: 'Aarti', role: 'customer' } or { name: 'Rajesh', role: 'artist' }
  const login = (userData) => {
    setUser(userData);
    localStorage.setItem('artvault_user', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('artvault_user');
    window.location.href = '/';
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
