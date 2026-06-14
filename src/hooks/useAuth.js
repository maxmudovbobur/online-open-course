import { useState, useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import toast from 'react-hot-toast';

export const useAuth = () => {
  const [user, setUser] = useLocalStorage('user', null);
  const [users, setUsers] = useLocalStorage('users', []);

  const register = (email, password, name) => {
    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
      toast.error('User already exists!');
      return false;
    }
    
    const newUser = { 
      id: Date.now(), 
      email, 
      password, 
      name,
      avatar: `https://ui-avatars.com/api/?name=${name}&background=6366f1&color=fff`,
      createdAt: new Date().toISOString(),
      ordersCount: 0,
      totalSpent: 0,
      phone: '',
      address: '',
      city: '',
      zipCode: ''
    };
    setUsers([...users, newUser]);
    setUser(newUser);
    toast.success('Registered successfully! 🎉');
    return true;
  };

  const login = (email, password) => {
    const foundUser = users.find(u => u.email === email && u.password === password);
    if (foundUser) {
      setUser(foundUser);
      toast.success(`Welcome back, ${foundUser.name}! ✨`);
      return true;
    }
    toast.error('Invalid credentials!');
    return false;
  };

  const logout = () => {
    setUser(null);
    toast.success('Logged out! 👋');
  };

  const updateProfile = (updates) => {
    if (!user) return;
    const updatedUser = { ...user, ...updates };
    setUser(updatedUser);
    setUsers(users.map(u => u.id === user.id ? updatedUser : u));
    toast.success('Profile updated! ✅');
  };

  const changePassword = useCallback((oldPassword, newPassword) => {
    if (!user) return false;
    
    if (user.password !== oldPassword) {
      toast.error('Current password is incorrect!');
      return false;
    }
    
    if (newPassword.length < 6) {
      toast.error('Password must be at least 6 characters');
      return false;
    }
    
    const updatedUser = { ...user, password: newPassword };
    setUser(updatedUser);
    setUsers(users.map(u => u.id === user.id ? updatedUser : u));
    toast.success('Password changed successfully! 🔒');
    return true;
  }, [user, users, setUser, setUsers]);

  const deleteAccount = useCallback(() => {
    if (!user) return false;
    
    setUsers(users.filter(u => u.id !== user.id));
    setUser(null);
    toast.success('Account deleted successfully. We\'re sad to see you go! 😢');
    return true;
  }, [user, users, setUsers, setUser]);

  return { 
    user, 
    register, 
    login, 
    logout, 
    updateProfile,
    changePassword,
    deleteAccount,
    isAuthenticated: !!user 
  };
};