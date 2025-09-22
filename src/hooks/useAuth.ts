import { useState, useEffect } from 'react';
import { User } from '../types';

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate auth check - replace with actual Supabase auth
    const checkAuth = async () => {
      try {
        // Mock user for demo
        const mockUser: User = {
          id: '1',
          email: 'demo@example.com',
          name: 'Demo User',
          connectedAccounts: [],
          createdAt: new Date().toISOString(),
        };
        setUser(mockUser);
      } catch (error) {
        console.error('Auth check failed:', error);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  const login = async (email: string, password: string) => {
    setLoading(true);
    try {
      // Implement actual login logic with Supabase
      console.log('Login:', email, password);
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    setUser(null);
  };

  return { user, loading, login, logout };
};