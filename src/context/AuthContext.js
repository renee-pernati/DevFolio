import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('pg_user');
    if (stored) {
      try { setUser(JSON.parse(stored)); } catch {}
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem('pg_users') || '[]');
    const found = users.find(u => u.email === email && u.password === password);
    if (!found) throw new Error('Invalid email or password');
    const u = { id: found.id, email: found.email, name: found.name };
    setUser(u);
    localStorage.setItem('pg_user', JSON.stringify(u));
    return u;
  };

  const signup = (name, email, password) => {
    const users = JSON.parse(localStorage.getItem('pg_users') || '[]');
    if (users.find(u => u.email === email)) throw new Error('Email already registered');
    const newUser = { id: Date.now().toString(), name, email, password };
    users.push(newUser);
    localStorage.setItem('pg_users', JSON.stringify(users));
    const u = { id: newUser.id, email: newUser.email, name: newUser.name };
    setUser(u);
    localStorage.setItem('pg_user', JSON.stringify(u));
    return u;
  };

  const loginAsGuest = () => {
    const u = { id: 'guest', email: 'guest@example.com', name: 'Guest User', isGuest: true };
    setUser(u);
    localStorage.setItem('pg_user', JSON.stringify(u));
    return u;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('pg_user');
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, loginAsGuest, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
