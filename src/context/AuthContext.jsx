import { createContext, useContext, useState } from 'react';

const AUTH_STORAGE_KEY = 'veeranvayal_auth_v1';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const raw = localStorage.getItem(AUTH_STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed && (parsed.role === 'admin' || parsed.role === 'village')) {
        return parsed;
      }
      return null;
    } catch {
      return null;
    }
  });

  const login = (username, password) => {
    const cleanUser = username.trim().toLowerCase();
    const cleanPass = password.trim();

    if (cleanUser === 'admin' && cleanPass === 'admin123') {
      const nextUser = {
        username: 'admin',
        role: 'admin',
        label: 'தலைவர் / President (Admin)',
      };
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(nextUser));
      setUser(nextUser);
      return { ok: true, user: nextUser };
    }

    if (cleanUser === 'village' && cleanPass === 'village123') {
      const nextUser = {
        username: 'village',
        role: 'village',
        label: 'ஊர் மக்கள் / Village People',
      };
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(nextUser));
      setUser(nextUser);
      return { ok: true, user: nextUser };
    }

    return {
      ok: false,
      error: 'பயனர்பெயர் அல்லது கடவுச்சொல் தவறு / Wrong username or password',
    };
  };

  const logout = () => {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoggedIn: Boolean(user),
        isAdmin: user?.role === 'admin',
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
}
