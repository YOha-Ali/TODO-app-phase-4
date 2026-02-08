'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { loginUser, registerUser } from '../lib/api'; // Assuming these are defined in api.ts

interface AuthState {
  token: string | null;
  userEmail: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

const initialAuthState: AuthState = {
  token: null,
  userEmail: null,
  isAuthenticated: false,
  loading: true, // Start as loading to check token
  error: null,
};

export function useAuth() {
  const [authState, setAuthState] = useState<AuthState>(initialAuthState);
  const router = useRouter();

  useEffect(() => {
    // On mount, check for existing token in localStorage
    const storedToken = localStorage.getItem('access_token');
    const storedEmail = localStorage.getItem('user_email');
    if (storedToken && storedEmail) {
      setAuthState({
        token: storedToken,
        userEmail: storedEmail,
        isAuthenticated: true,
        loading: false,
        error: null,
      });
    } else {
      setAuthState((prev) => ({ ...prev, loading: false }));
    }
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    setAuthState((prev) => ({ ...prev, loading: true, error: null }));
    try {
      const { access_token } = await loginUser(email, password);
      localStorage.setItem('access_token', access_token);
      localStorage.setItem('user_email', email); // Store email to display
      setAuthState({
        token: access_token,
        userEmail: email,
        isAuthenticated: true,
        loading: false,
        error: null,
      });
      router.push('/dashboard'); // Redirect to dashboard on successful login
      return true;
    } catch (err: any) {
      setAuthState((prev) => ({
        ...prev,
        error: err.message || 'Login failed',
        loading: false,
      }));
      return false;
    }
  }, [router]);

  const signup = useCallback(async (email: string, password: string) => {
    setAuthState((prev) => ({ ...prev, loading: true, error: null }));
    try {
      await registerUser(email, password);
      setAuthState((prev) => ({
        ...prev,
        loading: false,
        error: null,
      }));
      // After signup, automatically log in the user or redirect to login page
      router.push('/login'); 
      return true;
    } catch (err: any) {
      setAuthState((prev) => ({
        ...prev,
        error: err.message || 'Signup failed',
        loading: false,
      }));
      return false;
    }
  }, [router]);

  const logout = useCallback(() => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('user_email');
    setAuthState(initialAuthState);
    router.push('/login'); // Redirect to login page on logout
  }, [router]);

  return { ...authState, login, signup, logout };
}
