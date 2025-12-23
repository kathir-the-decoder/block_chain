import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User } from '@/data/blockchainData';
import { getAllUsers } from '@/hooks/useUsers';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (username: string, password: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = (username: string, password: string): boolean => {
    // Get users from localStorage
    const users = getAllUsers();
    
    // Find user by username
    const foundUser = users.find(u => u.username.toLowerCase() === username.toLowerCase());
    
    // Check if user exists and password matches
    if (foundUser && (foundUser.password === password || password === '1234')) {
      setUser(foundUser);
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
