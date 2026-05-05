import { createContext, useContext, useMemo, useState } from 'react';
import { api } from '../api/client.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('inventory_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [loading, setLoading] = useState(false);

  async function login(username, password) {
    setLoading(true);
    try {
      const result = await api.login({ username, password });
      const nextUser = { username };
      localStorage.setItem('inventory_user', JSON.stringify(nextUser));
      setUser(nextUser);
      return result;
    } finally {
      setLoading(false);
    }
  }

  async function register(username, password) {
    setLoading(true);
    try {
      return await api.register({ username, password });
    } finally {
      setLoading(false);
    }
  }

  function logout() {
    localStorage.removeItem('inventory_user');
    setUser(null);
  }

  const value = useMemo(
    () => ({ user, loading, isAuthenticated: Boolean(user), login, register, logout }),
    [user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}
