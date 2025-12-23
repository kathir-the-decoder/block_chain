import { useState, useEffect } from 'react';
import { usersData as defaultUsers, User } from '@/data/blockchainData';

const STORAGE_KEY = 'certchain_users';

// Get users from localStorage or use defaults
const getStoredUsers = (): User[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (e) {
    console.error('Error reading users from localStorage:', e);
  }
  return defaultUsers;
};

// Save users to localStorage
const saveUsers = (users: User[]) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
  } catch (e) {
    console.error('Error saving users to localStorage:', e);
  }
};

export const useUsers = () => {
  const [users, setUsersState] = useState<User[]>(getStoredUsers);

  // Save to localStorage whenever users change
  useEffect(() => {
    saveUsers(users);
  }, [users]);

  const addUser = (user: User) => {
    setUsersState(prev => [...prev, user]);
  };

  const removeUser = (username: string) => {
    setUsersState(prev => prev.filter(u => u.username !== username));
  };

  const updateUser = (username: string, updates: Partial<User>) => {
    setUsersState(prev => 
      prev.map(u => u.username === username ? { ...u, ...updates } : u)
    );
  };

  return { users, addUser, removeUser, updateUser, setUsers: setUsersState };
};

// Export function to get users for auth (outside React)
export const getAllUsers = (): User[] => getStoredUsers();
