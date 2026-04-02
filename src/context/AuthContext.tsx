import React, { createContext, useContext, useState } from 'react';
import api from '../api/api'; // Import our Django API service
import { useNavigate } from 'react-router-dom';

interface AuthContextType {
  token: string | null;
  loading: boolean;
  login: (username: string, password: string) => Promise<void>;
  register: (username: string, email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  // Read the token from localStorage on initial load
  const [token, setToken] = useState(localStorage.getItem('access_token'));
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Login function
  const login = async (username: string, password: string) => {
    setLoading(true);
    try {
      const response = await api.post('/token/', { username, password });
      
      const { access, refresh } = response.data;
      localStorage.setItem('access_token', access);
      localStorage.setItem('refresh_token', refresh);
      
      setToken(access); // Update the state
      
      navigate('/dashboard'); // Redirect on successful login
    } catch (error) {
      console.error("Login failed:", error);
      // Re-throw the error so the component can catch it
      throw new Error('Login failed. Please check credentials.');
    } finally {
      setLoading(false);
    }
  };

  // Register function
  const register = async (username: string, email: string, password: string) => {
    setLoading(true);
    try {
      await api.post('/register/', { username, email, password });
      
      navigate('/login'); // Redirect to login page on successful registration
    } catch (error) {
      console.error("Registration failed:", error);
      // Re-throw the error so the component can catch it
      throw new Error('Registration failed. Username or email may already exist.');
    } finally {
      setLoading(false);
    }
  };

  // Logout function
  const logout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    setToken(null);
    navigate('/login'); // Redirect to login on logout
  };

  return (
    <AuthContext.Provider value={{ token, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook to use the auth context
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}