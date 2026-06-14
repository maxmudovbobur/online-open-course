import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiUser, FiLock, FiGlobe, FiMoon, FiBell, FiArrowLeft, FiCheck } from 'react-icons/fi';
import { useAuth } from '../hooks/useAuth';
import toast from 'react-hot-toast';

export const SettingsPage = ({ onNavigate }) => {
  const { user, changePassword } = useAuth();
  const [passwordData, setPasswordData] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState('en');

  if (!user) {
    return (
      <div className="pt-32 pb-20 min-h-screen flex items-center justify-center">
        <div className="text-center"><FiUser className="text-6xl text-gray-500 mx-auto mb-4" /><h2 className="text-2xl font-bold text-white mb-2">Please login first</h2><button onClick={() => onNavigate('login')} className="px-6 py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white">Login Now</button></div>
      </div>
    );
  }

  const handlePasswordChange = (e) => {
    e.preventDefault();
    if (passwordData.newPassword !== passwordData.confirmPassword) { toast.error('Passwords do not match'); return; }
    changePassword(passwordData.currentPassword, passwordData.newPassword);
    setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
  };

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="container mx-auto px-4 max-w-2xl">
        <button onClick={() => onNavigate('profile')} className="mb-6 flex items-center gap-2 text-gray-400 hover:text-white"><FiArrowLeft /> Back to Profile</button>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-effect rounded-3xl p-8">
          <h1 className="text-3xl font-bold text-white mb-8 text-center">Settings</h1>

          <div className="mb-8">
            <h2 className="text-xl font-semibold text-white mb-4">Change Password</h2>
            <form onSubmit={handlePasswordChange} className="space-y-4">
              <input type="password" placeholder="Current Password" value={passwordData.currentPassword} onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })} className="w-full px-4 py-3 rounded-xl glass-effect text-white placeholder-gray-400" required />
              <input type="password" placeholder="New Password" value={passwordData.newPassword} onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })} className="w-full px-4 py-3 rounded-xl glass-effect text-white placeholder-gray-400" required />
              <input type="password" placeholder="Confirm New Password" value={passwordData.confirmPassword} onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })} className="w-full px-4 py-3 rounded-xl glass-effect text-white placeholder-gray-400" required />
              <button type="submit" className="w-full py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold">Update Password</button>
            </form>
          </div>

          <div className="mb-8">
            <h2 className="text-xl font-semibold text-white mb-4">Preferences</h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-4 glass-effect rounded-xl">
                <div><div className="text-white font-medium">Dark Mode</div><div className="text-gray-400 text-sm">Switch between light and dark theme</div></div>
                <button onClick={() => setDarkMode(!darkMode)} className={`w-12 h-6 rounded-full transition ${darkMode ? 'bg-blue-500' : 'bg-gray-600'} relative`}>
                  <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition ${darkMode ? 'right-0.5' : 'left-0.5'}`} />
                </button>
              </div>
              <div className="flex items-center justify-between p-4 glass-effect rounded-xl">
                <div><div className="text-white font-medium">Language</div><div className="text-gray-400 text-sm">Choose your preferred language</div></div>
                <select value={language} onChange={(e) => setLanguage(e.target.value)} className="px-3 py-1 rounded-lg glass-effect text-white">
                  <option value="en">English</option><option value="es">Español</option><option value="fr">Français</option>
                </select>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-6">
            <h2 className="text-xl font-semibold text-red-400 mb-4">Danger Zone</h2>
            <button onClick={() => toast.error('Contact support to delete account')} className="w-full p-4 rounded-xl bg-red-500/10 text-red-400 hover:bg-red-500/20 transition">Delete Account</button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};