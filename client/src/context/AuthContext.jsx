import React, { createContext, useState, useEffect, useContext, useCallback } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [authLoading, setAuthLoading] = useState(true);

  const API_BASE = import.meta.env.VITE_API_URL || '/api';

  // ── Verify Current Session ───────────────────────────────────────────────
  const checkSession = useCallback(async (authToken) => {
    if (!authToken) {
      setUser(null);
      setAuthLoading(false);
      return;
    }

    try {
      const response = await axios.get(`${API_BASE}/auth/me`, {
        headers: {
          Authorization: `Bearer ${authToken}`,
        },
      });
      setUser(response.data.data);
    } catch (error) {
      console.error('Session verification failed:', error);
      // Token expired or invalid
      localStorage.removeItem('token');
      setToken('');
      setUser(null);
    } finally {
      setAuthLoading(false);
    }
  }, [API_BASE]);

  useEffect(() => {
    checkSession(token);
  }, [token, checkSession]);

  // ── Register Method ──────────────────────────────────────────────────────
  const register = async (name, email, password) => {
    try {
      const response = await axios.post(`${API_BASE}/auth/register`, {
        name,
        email,
        password,
      });

      const { data } = response.data;
      localStorage.setItem('token', data.token);
      setToken(data.token);
      setUser(data);
      toast.success('👋 Welcome! Registration successful.');
      return true;
    } catch (error) {
      const msg = error.response?.data?.message || 'Registration failed';
      toast.error(msg);
      throw new Error(msg);
    }
  };

  // ── Login Method ─────────────────────────────────────────────────────────
  const login = async (email, password) => {
    try {
      const response = await axios.post(`${API_BASE}/auth/login`, {
        email,
        password,
      });

      const { data } = response.data;
      localStorage.setItem('token', data.token);
      setToken(data.token);
      setUser(data);
      toast.success(`👋 Welcome back, ${data.name}!`);
      return true;
    } catch (error) {
      const msg = error.response?.data?.message || 'Login failed';
      toast.error(msg);
      throw new Error(msg);
    }
  };

  // ── Logout Method ────────────────────────────────────────────────────────
  const logout = () => {
    localStorage.removeItem('token');
    setToken('');
    setUser(null);
    toast.success('🔒 Logged out successfully.');
  };

  // ── Google Login Method ──────────────────────────────────────────────────
  const loginWithGoogle = async (credential) => {
    try {
      const response = await axios.post(`${API_BASE}/auth/google`, { credential });
      const { data } = response.data;
      localStorage.setItem('token', data.token);
      setToken(data.token);
      setUser(data);
      toast.success(`👋 Welcome, ${data.name}!`);
      return true;
    } catch (error) {
      const msg = error.response?.data?.message || 'Google Sign-In failed';
      toast.error(msg);
      throw new Error(msg);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        authLoading,
        register,
        login,
        logout,
        loginWithGoogle,
      }}
    >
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
