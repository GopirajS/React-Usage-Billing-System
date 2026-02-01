import React, { createContext, useContext, useState, useEffect } from 'react';
import { createApiUrl } from '../config/api';

const AuthContext = createContext(null);

// Cookie helper functions
const setCookie = (name, value, days) => {
  const expires = new Date(Date.now() + days * 864e5).toUTCString();
  document.cookie = `${name}=${value}; expires=${expires}; path=/; SameSite=Lax`;
};

const getCookie = (name) => {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) {
    return parts.pop().split(';').shift();
  }
  return null;
};

const deleteCookie = (name) => {
  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem('user');
      console.log('Initial user from localStorage:', stored);
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });
  const [token, setToken] = useState(() => {
    // First try to get token from localStorage (from previous login)
    try {
      const stored = localStorage.getItem('user');
      if (stored) {
        const userData = JSON.parse(stored);
        if (userData.token) {
          console.log('Initial token from localStorage:', userData.token);
          return userData.token;
        }
      }
    } catch {
      // Ignore parse errors
    }
    // Fall back to cookie
    const t = getCookie('token');
    console.log('Initial token from cookie:', t);
    return t;
  });

  // Debug logging
  useEffect(() => {
    console.log('Auth state changed - token:', token, 'user:', user ? 'present' : 'null', 'isAuthenticated:', !!(token && user));
  }, [token, user]);

  const login = async (email, password) => {
    try {
      const response = await fetch(createApiUrl('/api/auth/login'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        // Store token in cookie
        setCookie('token', data.user.token, 7);
        localStorage.setItem('user', JSON.stringify(data.user));
        setToken(data.user.token);
        setUser(data.user);
        return { success: true, data };
      } else {
        return { success: false, message: data.message || 'Login failed' };
      }
    } catch (error) {
      return { success: false, message: 'Network error. Please try again.' };
    }
  };

  const logout = () => {
    deleteCookie('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
  };

  const value = React.useMemo(() => ({
    user,
    token,
    login,
    logout,
    isAuthenticated: !!(token && user),
  }), [user, token]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
