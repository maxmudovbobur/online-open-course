// hooks/useAuth.js
import { useState, useCallback, useEffect } from 'react';
import { useLocalStorage } from './useLocalStorage';
import toast from 'react-hot-toast';

export const useAuth = () => {
  const [user, setUser] = useLocalStorage('user', null);
  const [users, setUsers] = useLocalStorage('users', []);

  // DEFAULT ADMIN YARATISH (agar users bo'sh bo'lsa)
  useEffect(() => {
    if (users.length === 0) {
      const defaultAdmin = {
        id: Date.now(),
        email: 'admin@globalshop.com',
        password: 'admin123',
        name: 'Super Admin',
        role: 'admin',
        avatar: 'https://ui-avatars.com/api/?name=Admin&background=ef4444&color=fff',
        createdAt: new Date().toISOString(),
        ordersCount: 0,
        totalSpent: 0,
        phone: '+998 90 123 45 67',
        address: 'Main Street 123',
        city: 'Tashkent',
        zipCode: '100000',
        lastPasswordChange: new Date().toISOString()
      };
      setUsers([defaultAdmin]);
      console.log('✅ Default admin created!');
    }
  }, []);

  // Admin ro'yxatdan o'tish
  const registerAdmin = (email, password, name, adminSecret) => {
    const ADMIN_SECRET = 'ADMIN123';
    
    // Debug uchun
    console.log('🔐 Admin Registration Debug:');
    console.log('Entered secret:', adminSecret);
    console.log('Expected secret:', ADMIN_SECRET);
    console.log('Secret match:', adminSecret === ADMIN_SECRET);
    
    if (adminSecret !== ADMIN_SECRET) {
      toast.error('Invalid admin secret code!');
      return false;
    }

    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
      toast.error('User already exists!');
      return false;
    }
    
    const newAdmin = { 
      id: Date.now(), 
      email, 
      password, 
      name,
      role: 'admin',
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=ef4444&color=fff`,
      createdAt: new Date().toISOString(),
      ordersCount: 0,
      totalSpent: 0,
      phone: '',
      address: '',
      city: '',
      zipCode: '',
      lastPasswordChange: new Date().toISOString(),
      permissions: ['manage_users', 'manage_products', 'manage_orders', 'view_analytics']
    };
    
    const updatedUsers = [...users, newAdmin];
    setUsers(updatedUsers);
    setUser(newAdmin);
    
    // LocalStorage'ga ham saqlash
    localStorage.setItem('user', JSON.stringify(newAdmin));
    localStorage.setItem('users', JSON.stringify(updatedUsers));
    
    toast.success('Admin registered successfully! 👑');
    return true;
  };

  // Oddiy user registratsiya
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
      role: 'user',
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=6366f1&color=fff`,
      createdAt: new Date().toISOString(),
      ordersCount: 0,
      totalSpent: 0,
      phone: '',
      address: '',
      city: '',
      zipCode: '',
      lastPasswordChange: new Date().toISOString()
    };
    
    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);
    setUser(newUser);
    
    localStorage.setItem('user', JSON.stringify(newUser));
    localStorage.setItem('users', JSON.stringify(updatedUsers));
    
    toast.success(`Welcome ${name}! 🎉`);
    return true;
  };

  // Login funksiyasi
  const login = (email, password) => {
    console.log('🔑 Login attempt:', email);
    
    const foundUser = users.find(u => u.email === email && u.password === password);
    
    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem('user', JSON.stringify(foundUser));
      
      const roleText = foundUser.role === 'admin' ? '👑 Admin' : '👤 User';
      toast.success(`Welcome back, ${foundUser.name}! ${roleText} ✨`);
      
      console.log('✅ Login successful:', foundUser);
      return true;
    }
    
    console.log('❌ Login failed: Invalid credentials');
    toast.error('Invalid email or password!');
    return false;
  };

  // Logout
  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    toast.success('Logged out successfully! 👋');
  };

  // Profile update (to'liq versiya)
  const updateProfile = useCallback((updates) => {
    if (!user) {
      toast.error('Please login first');
      return false;
    }
    
    const updatedUser = { 
      ...user, 
      ...updates,
      // Agar avatar o'zgarmagan bo'lsa, eski avatar qolsin
      avatar: updates.avatar || user.avatar
    };
    
    setUser(updatedUser);
    setUsers(users.map(u => u.id === user.id ? updatedUser : u));
    
    localStorage.setItem('user', JSON.stringify(updatedUser));
    localStorage.setItem('users', JSON.stringify(users.map(u => u.id === user.id ? updatedUser : u)));
    
    toast.success('Profile updated successfully! ✅');
    return true;
  }, [user, users, setUser, setUsers]);

  // Change password (to'liq versiya)
  const changePassword = useCallback((oldPassword, newPassword) => {
    if (!user) {
      toast.error('Please login first');
      return false;
    }
    
    if (user.password !== oldPassword) {
      toast.error('Current password is incorrect!');
      return false;
    }
    
    if (newPassword.length < 6) {
      toast.error('Password must be at least 6 characters');
      return false;
    }
    
    const updatedUser = { 
      ...user, 
      password: newPassword,
      lastPasswordChange: new Date().toISOString()
    };
    
    setUser(updatedUser);
    setUsers(users.map(u => u.id === user.id ? updatedUser : u));
    
    localStorage.setItem('user', JSON.stringify(updatedUser));
    localStorage.setItem('users', JSON.stringify(users.map(u => u.id === user.id ? updatedUser : u)));
    
    toast.success('Password changed successfully! 🔒');
    return true;
  }, [user, users, setUser, setUsers]);

  // Delete account (to'liq versiya)
  const deleteAccount = useCallback(() => {
    if (!user) return false;
    
    const updatedUsers = users.filter(u => u.id !== user.id);
    setUsers(updatedUsers);
    setUser(null);
    
    localStorage.removeItem('user');
    localStorage.setItem('users', JSON.stringify(updatedUsers));
    
    // Wishlist va Cartni ham tozalash
    localStorage.removeItem('wishlist');
    localStorage.removeItem('cart');
    
    toast.success('Account deleted successfully. We\'re sad to see you go! 😢');
    return true;
  }, [user, users, setUsers, setUser]);

  // Admin: barcha userlar
  const getAllUsers = useCallback(() => {
    if (!user || user.role !== 'admin') {
      toast.error('Access denied! Admin only.');
      return [];
    }
    return users;
  }, [user, users]);

  // Admin: user o'chirish
  const deleteUser = useCallback((userId) => {
    if (!user || user.role !== 'admin') {
      toast.error('Access denied! Admin only.');
      return false;
    }
    
    if (user.id === userId) {
      toast.error('Cannot delete your own account while logged in!');
      return false;
    }
    
    const updatedUsers = users.filter(u => u.id !== userId);
    setUsers(updatedUsers);
    localStorage.setItem('users', JSON.stringify(updatedUsers));
    
    toast.success('User deleted successfully!');
    return true;
  }, [user, users, setUsers]);

  // Admin: user rolini o'zgartirish
  const updateUserRole = useCallback((userId, newRole) => {
    if (!user || user.role !== 'admin') {
      toast.error('Access denied! Admin only.');
      return false;
    }
    
    const updatedUsers = users.map(u => 
      u.id === userId ? { ...u, role: newRole } : u
    );
    
    setUsers(updatedUsers);
    localStorage.setItem('users', JSON.stringify(updatedUsers));
    
    // Agar o'zgartirilayotgan user current user bo'lsa
    if (user.id === userId) {
      const updatedUser = { ...user, role: newRole };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
    }
    
    toast.success(`User role updated to ${newRole}!`);
    return true;
  }, [user, users, setUsers, setUser]);

  // Admin tekshirish
  const isAdmin = useCallback(() => {
    return user?.role === 'admin';
  }, [user]);

  // User ma'lumotlarini olish
  const getUserById = useCallback((userId) => {
    return users.find(u => u.id === userId);
  }, [users]);

  // Order statistikasini yangilash
  const updateOrderStats = useCallback((orderTotal) => {
    if (!user) return;
    
    const updatedUser = {
      ...user,
      ordersCount: (user.ordersCount || 0) + 1,
      totalSpent: (user.totalSpent || 0) + orderTotal
    };
    
    setUser(updatedUser);
    setUsers(users.map(u => u.id === user.id ? updatedUser : u));
    
    localStorage.setItem('user', JSON.stringify(updatedUser));
    localStorage.setItem('users', JSON.stringify(users.map(u => u.id === user.id ? updatedUser : u)));
  }, [user, users, setUser, setUsers]);

  return { 
    user, 
    register, 
    registerAdmin,
    login, 
    logout, 
    updateProfile,
    changePassword,
    deleteAccount,
    getAllUsers,
    deleteUser,
    updateUserRole,
    isAdmin,
    getUserById,
    updateOrderStats,
    isAuthenticated: !!user 
  };
};