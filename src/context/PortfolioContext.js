import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useAuth } from './AuthContext';

const PortfolioContext = createContext(null);

export const DEFAULT_PORTFOLIO = {
  id: null,
  name: 'My Portfolio',
  theme: 'modern-dark',
  accentColor: '#6366f1',
  font: 'Inter',
  personal: {
    fullName: '', title: '', about: '', location: '',
    email: '', phone: '', website: '', profilePicture: '', resume: '',
  },
  social: {
    github: '', linkedin: '', twitter: '', instagram: '', youtube: '', portfolio: '',
    custom: [],
  },
  skills: {
    frontend: [], backend: [], languages: [], databases: [], tools: [], frameworks: [],
  },
  education: [],
  experience: [],
  projects: [],
  certifications: [],
  achievements: [],
  sectionOrder: ['hero','about','skills','education','experience','projects','certifications','achievements','contact'],
  createdAt: null,
  updatedAt: null,
};

export function PortfolioProvider({ children }) {
  const { user } = useAuth();
  const [portfolios, setPortfolios] = useState([]);
  const [activePortfolio, setActivePortfolio] = useState(null);
  const [isDirty, setIsDirty] = useState(false);

  const storageKey = user ? `pg_portfolios_${user.id}` : null;

  useEffect(() => {
    if (storageKey) {
      try {
        const stored = localStorage.getItem(storageKey);
        setPortfolios(stored ? JSON.parse(stored) : []);
      } catch { setPortfolios([]); }
    }
  }, [storageKey]);

  const save = useCallback((updated) => {
    if (!storageKey) return;
    localStorage.setItem(storageKey, JSON.stringify(updated));
    setPortfolios(updated);
  }, [storageKey]);

  const createPortfolio = useCallback((name = 'New Portfolio') => {
    const newP = {
      ...JSON.parse(JSON.stringify(DEFAULT_PORTFOLIO)),
      id: Date.now().toString(),
      name,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    const updated = [...portfolios, newP];
    save(updated);
    setActivePortfolio(newP);
    return newP;
  }, [portfolios, save]);

  const updatePortfolio = useCallback((id, changes) => {
    setPortfolios(prev => {
      const updated = prev.map(p =>
        p.id === id ? { ...p, ...changes, updatedAt: new Date().toISOString() } : p
      );
      if (storageKey) localStorage.setItem(storageKey, JSON.stringify(updated));
      return updated;
    });
    setActivePortfolio(prev => prev?.id === id ? { ...prev, ...changes, updatedAt: new Date().toISOString() } : prev);
    setIsDirty(true);
  }, [storageKey]);

  const deletePortfolio = useCallback((id) => {
    const updated = portfolios.filter(p => p.id !== id);
    save(updated);
    if (activePortfolio?.id === id) setActivePortfolio(null);
  }, [portfolios, save, activePortfolio]);

  const loadPortfolio = useCallback((id) => {
    const found = portfolios.find(p => p.id === id);
    if (found) { setActivePortfolio(found); setIsDirty(false); }
    return found;
  }, [portfolios]);

  const saveActivePortfolio = useCallback(() => {
    if (!activePortfolio) return;
    const updated = portfolios.map(p =>
      p.id === activePortfolio.id ? { ...activePortfolio, updatedAt: new Date().toISOString() } : p
    );
    save(updated);
    setIsDirty(false);
  }, [activePortfolio, portfolios, save]);

  const updateActivePortfolio = useCallback((changes) => {
    setActivePortfolio(prev => ({ ...prev, ...changes }));
    setIsDirty(true);
  }, []);

  const duplicatePortfolio = useCallback((id) => {
    const found = portfolios.find(p => p.id === id);
    if (!found) return;
    const copy = {
      ...JSON.parse(JSON.stringify(found)),
      id: Date.now().toString(),
      name: found.name + ' (Copy)',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    const updated = [...portfolios, copy];
    save(updated);
    return copy;
  }, [portfolios, save]);

  return (
    <PortfolioContext.Provider value={{
      portfolios, activePortfolio, isDirty,
      createPortfolio, updatePortfolio, deletePortfolio,
      loadPortfolio, saveActivePortfolio, updateActivePortfolio,
      duplicatePortfolio, setActivePortfolio,
    }}>
      {children}
    </PortfolioContext.Provider>
  );
}

export const usePortfolio = () => useContext(PortfolioContext);
