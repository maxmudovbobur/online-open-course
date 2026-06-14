import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiUser, FiLock, FiGlobe, FiMoon, FiBell, FiArrowLeft, 
  FiCheck, FiEye, FiEyeOff, FiShield, FiMail, FiPhone,
  FiCreditCard, FiTrash2, FiAlertCircle, FiSave, FiX,
  FiSun, FiSmartphone, FiKey, FiUserCheck, FiDatabase,
  FiRefreshCw, FiDownload, FiPrinter, FiShare2, FiHelpCircle,
  FiLogOut, FiHome, FiSettings, FiUsers, FiShoppingBag,
  FiHeart, FiStar, FiTrendingUp, FiCalendar, FiClock
} from 'react-icons/fi';
import { useAuth } from '../hooks/useAuth';
import toast from 'react-hot-toast';

export const SettingsPage = ({ onNavigate }) => {
  const { user, changePassword, deleteAccount, updateProfile, logout } = useAuth();
  
  // Password state
  const [passwordData, setPasswordData] = useState({ 
    currentPassword: '', 
    newPassword: '', 
    confirmPassword: '' 
  });
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState({ score: 0, message: '', color: '', width: 0 });
  const [activeSettingsTab, setActiveSettingsTab] = useState('general');
  
  // Settings state - localStorage dan yuklash
  const [settings, setSettings] = useState({
    darkMode: true,
    language: 'en',
    emailNotifications: true,
    orderUpdates: true,
    promotionalEmails: false,
    twoFactorAuth: false,
    autoSave: true,
    compactView: false,
    reducedMotion: false,
    highContrast: false
  });
  
  // Data management state
  const [showDataModal, setShowDataModal] = useState(false);
  const [backupDate, setBackupDate] = useState(null);
  
  // Load settings from localStorage
  useEffect(() => {
    const savedSettings = localStorage.getItem('userSettings');
    if (savedSettings) {
      try {
        const parsed = JSON.parse(savedSettings);
        setSettings(prev => ({ ...prev, ...parsed }));
      } catch (e) {
        console.error('Error loading settings:', e);
      }
    }
  }, []);
  
  // Save settings to localStorage
  useEffect(() => {
    localStorage.setItem('userSettings', JSON.stringify(settings));
  }, [settings]);
  
  // Apply dark mode
  useEffect(() => {
    if (settings.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [settings.darkMode]);
  
  // Password strength checker
  const checkPasswordStrength = (password) => {
    let score = 0;
    let message = '';
    let color = '';
    
    if (password.length === 0) {
      setPasswordStrength({ score: 0, message: '', color: '', width: 0 });
      return;
    }
    
    if (password.length >= 8) score++;
    if (password.match(/[a-z]/)) score++;
    if (password.match(/[A-Z]/)) score++;
    if (password.match(/[0-9]/)) score++;
    if (password.match(/[^a-zA-Z0-9]/)) score++;
    
    const width = (score / 5) * 100;
    
    if (score <= 2) {
      message = 'Weak';
      color = 'text-red-400 bg-red-400';
    } else if (score <= 4) {
      message = 'Medium';
      color = 'text-yellow-400 bg-yellow-400';
    } else {
      message = 'Strong';
      color = 'text-green-400 bg-green-400';
    }
    
    setPasswordStrength({ score, message, color, width });
  };
  
  useEffect(() => {
    checkPasswordStrength(passwordData.newPassword);
  }, [passwordData.newPassword]);
  
  // Handle password change
  const handlePasswordChange = async (e) => {
    e.preventDefault();
    
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error('New passwords do not match');
      return;
    }
    
    if (passwordStrength.score < 3) {
      toast.error('Please use a stronger password');
      return;
    }
    
    if (passwordData.newPassword.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }
    
    setIsLoading(true);
    
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const success = changePassword(passwordData.currentPassword, passwordData.newPassword);
    if (success) {
      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setIsChangingPassword(false);
    }
    setIsLoading(false);
  };
  
  // Handle setting change
  const handleSettingChange = (key) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
    toast.success(`${key.replace(/([A-Z])/g, ' $1').trim()} updated!`);
  };
  
  // Handle language change
  const handleLanguageChange = (lang) => {
    setSettings(prev => ({ ...prev, language: lang }));
    toast.success(`Language changed to ${getLanguageName(lang)}`);
  };
  
  const getLanguageName = (code) => {
    const languages = {
      en: 'English',
      uz: 'Uzbek',
      ru: 'Russian',
      fr: 'French',
      es: 'Spanish',
      de: 'German',
      zh: 'Chinese',
      ar: 'Arabic',
      tr: 'Turkish',
      ko: 'Korean'
    };
    return languages[code] || code.toUpperCase();
  };
  
  // Handle delete account
  const handleDeleteAccount = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    deleteAccount();
    logout();
    onNavigate('home');
    setIsLoading(false);
  };
  
  // Handle dark mode toggle
  const toggleDarkMode = () => {
    setSettings(prev => ({ ...prev, darkMode: !prev.darkMode }));
    toast.success(`${settings.darkMode ? 'Light' : 'Dark'} mode activated`);
  };
  
  // Export data
  const exportData = () => {
    const data = {
      user: user,
      settings: settings,
      timestamp: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `globalshop-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Data exported successfully!');
  };
  
  // Import data
  const importData = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const data = JSON.parse(event.target.result);
          if (data.settings) {
            setSettings(prev => ({ ...prev, ...data.settings }));
            toast.success('Settings imported successfully!');
          }
        } catch (error) {
          toast.error('Invalid backup file');
        }
      };
      reader.readAsText(file);
    }
  };
  
  // Clear all data
  const clearAllData = () => {
    if (window.confirm('Are you sure you want to clear all app data? This action cannot be undone.')) {
      localStorage.clear();
      toast.success('All data cleared! Page will reload.');
      setTimeout(() => window.location.reload(), 1500);
    }
  };
  
  // Get last backup date
  useEffect(() => {
    const lastBackup = localStorage.getItem('lastBackup');
    if (lastBackup) {
      setBackupDate(new Date(lastBackup));
    }
  }, []);
  
  const updateLastBackup = () => {
    const now = new Date();
    localStorage.setItem('lastBackup', now.toISOString());
    setBackupDate(now);
  };
  
  const settingsTabs = [
    { id: 'general', label: 'General', icon: <FiSettings /> },
    { id: 'security', label: 'Security', icon: <FiShield /> },
    { id: 'notifications', label: 'Notifications', icon: <FiBell /> },
    { id: 'data', label: 'Data & Privacy', icon: <FiDatabase /> },
    { id: 'appearance', label: 'Appearance', icon: <FiMoon /> }
  ];
  
  if (!user) {
    return (
      <div className="pt-32 pb-20 min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center max-w-md"
        >
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 flex items-center justify-center">
            <FiUser className="text-4xl text-blue-400" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Please Login First</h2>
          <p className="text-gray-400 mb-6">Sign in to access your settings</p>
          <button 
            onClick={() => onNavigate('login')} 
            className="px-6 py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold hover:shadow-lg transition"
          >
            Login Now
          </button>
        </motion.div>
      </div>
    );
  }
  
  return (
    <div className="pt-24 pb-20 min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Navigation */}
        <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
          <button 
            onClick={() => onNavigate('profile')} 
            className="flex items-center gap-2 text-gray-400 hover:text-white transition group"
          >
            <FiArrowLeft className="group-hover:-translate-x-1 transition" /> Back to Profile
          </button>
          <button 
            onClick={() => {
              logout();
              onNavigate('home');
            }} 
            className="flex items-center gap-2 text-red-400 hover:text-red-300 transition"
          >
            <FiLogOut /> Logout
          </button>
        </div>
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
            <FiSettings className="text-3xl text-white" />
          </div>
          <h1 className="text-4xl font-bold text-white">Settings</h1>
          <p className="text-gray-400 mt-2">Manage your account preferences and security</p>
        </motion.div>
        
        {/* Settings Tabs */}
        <div className="flex flex-wrap gap-2 mb-8 border-b border-white/10 pb-2">
          {settingsTabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveSettingsTab(tab.id)}
              className={`px-5 py-2.5 rounded-xl flex items-center gap-2 transition-all ${
                activeSettingsTab === tab.id
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                  : 'text-gray-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>
        
        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* General Settings Tab */}
          {activeSettingsTab === 'general' && (
            <div className="space-y-6">
              {/* Language Settings */}
              <div className="glass-effect rounded-2xl p-6">
                <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                  <FiGlobe className="text-blue-400" /> Language & Region
                </h2>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 flex-wrap gap-4">
                    <div>
                      <div className="text-white font-medium">Interface Language</div>
                      <div className="text-gray-400 text-sm">Choose your preferred language for the interface</div>
                    </div>
                    <select
                      value={settings.language}
                      onChange={(e) => handleLanguageChange(e.target.value)}
                      className="px-4 py-2 rounded-xl glass-effect text-white focus:outline-none focus:border-blue-500 border border-white/10 cursor-pointer"
                    >
                      <option value="en">🇺🇸 English</option>
                      <option value="uz">🇺🇿 Uzbek</option>
                      <option value="ru">🇷🇺 Russian</option>
                      <option value="fr">🇫🇷 French</option>
                      <option value="es">🇪🇸 Spanish</option>
                      <option value="de">🇩🇪 German</option>
                      <option value="zh">🇨🇳 Chinese</option>
                      <option value="ar">🇸🇦 Arabic</option>
                      <option value="tr">🇹🇷 Turkish</option>
                      <option value="ko">🇰🇷 Korean</option>
                    </select>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                    <div>
                      <div className="text-white font-medium">Time Zone</div>
                      <div className="text-gray-400 text-sm">Your current time zone</div>
                    </div>
                    <div className="text-gray-300 text-sm">
                      {Intl.DateTimeFormat().resolvedOptions().timeZone}
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                    <div>
                      <div className="text-white font-medium">Date Format</div>
                      <div className="text-gray-400 text-sm">How dates are displayed</div>
                    </div>
                    <select className="px-4 py-2 rounded-xl glass-effect text-white focus:outline-none focus:border-blue-500 border border-white/10">
                      <option>MM/DD/YYYY</option>
                      <option>DD/MM/YYYY</option>
                      <option>YYYY-MM-DD</option>
                    </select>
                  </div>
                </div>
              </div>
              
              {/* Auto-save Settings */}
              <div className="glass-effect rounded-2xl p-6">
                <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                  <FiRefreshCw className="text-blue-400" /> Auto-save Preferences
                </h2>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                    <div>
                      <div className="text-white font-medium">Auto-save Settings</div>
                      <div className="text-gray-400 text-sm">Automatically save your preferences</div>
                    </div>
                    <button
                      onClick={() => handleSettingChange('autoSave')}
                      className={`w-12 h-6 rounded-full transition ${settings.autoSave ? 'bg-gradient-to-r from-blue-500 to-purple-600' : 'bg-gray-600'} relative`}
                    >
                      <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition ${settings.autoSave ? 'right-0.5' : 'left-0.5'}`} />
                    </button>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                    <div>
                      <div className="text-white font-medium">Compact View</div>
                      <div className="text-gray-400 text-sm">Show more items per page</div>
                    </div>
                    <button
                      onClick={() => handleSettingChange('compactView')}
                      className={`w-12 h-6 rounded-full transition ${settings.compactView ? 'bg-gradient-to-r from-blue-500 to-purple-600' : 'bg-gray-600'} relative`}
                    >
                      <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition ${settings.compactView ? 'right-0.5' : 'left-0.5'}`} />
                    </button>
                  </div>
                </div>
              </div>
              
              {/* Help & Support */}
              <div className="glass-effect rounded-2xl p-6">
                <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                  <FiHelpCircle className="text-blue-400" /> Help & Support
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <button className="flex items-center gap-3 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition text-left">
                    <FiHelpCircle className="text-blue-400 text-xl" />
                    <div>
                      <div className="text-white font-medium">FAQ</div>
                      <div className="text-gray-400 text-sm">Frequently asked questions</div>
                    </div>
                  </button>
                  <button className="flex items-center gap-3 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition text-left">
                    <FiMail className="text-blue-400 text-xl" />
                    <div>
                      <div className="text-white font-medium">Contact Support</div>
                      <div className="text-gray-400 text-sm">Get help from our team</div>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          )}
          
          {/* Security Settings Tab */}
          {activeSettingsTab === 'security' && (
            <div className="space-y-6">
              {/* Change Password */}
              <div className="glass-effect rounded-2xl p-6">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-semibold text-white flex items-center gap-2">
                    <FiLock className="text-blue-400" /> Password Settings
                  </h2>
                  {!isChangingPassword && (
                    <button
                      onClick={() => setIsChangingPassword(true)}
                      className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-medium hover:shadow-lg transition"
                    >
                      Change Password
                    </button>
                  )}
                </div>
                
                <AnimatePresence>
                  {isChangingPassword && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <form onSubmit={handlePasswordChange} className="space-y-4 mt-4">
                        <div>
                          <label className="block text-gray-300 text-sm mb-2">Current Password</label>
                          <div className="relative">
                            <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input
                              type={showCurrentPassword ? "text" : "password"}
                              placeholder="Enter current password"
                              value={passwordData.currentPassword}
                              onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                              className="w-full pl-10 pr-12 py-3 rounded-xl glass-effect text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 border border-white/10"
                              required
                            />
                            <button
                              type="button"
                              onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                            >
                              {showCurrentPassword ? <FiEyeOff /> : <FiEye />}
                            </button>
                          </div>
                        </div>
                        
                        <div>
                          <label className="block text-gray-300 text-sm mb-2">New Password</label>
                          <div className="relative">
                            <FiKey className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input
                              type={showNewPassword ? "text" : "password"}
                              placeholder="Enter new password"
                              value={passwordData.newPassword}
                              onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                              className="w-full pl-10 pr-12 py-3 rounded-xl glass-effect text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 border border-white/10"
                              required
                            />
                            <button
                              type="button"
                              onClick={() => setShowNewPassword(!showNewPassword)}
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                            >
                              {showNewPassword ? <FiEyeOff /> : <FiEye />}
                            </button>
                          </div>
                          {passwordData.newPassword && (
                            <div className="mt-2">
                              <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                                <div className={`h-full ${passwordStrength.color.replace('text-', 'bg-')}`} style={{ width: `${passwordStrength.width}%` }} />
                              </div>
                              <p className={`text-xs mt-1 ${passwordStrength.color.replace('bg-', 'text-')}`}>
                                Password strength: {passwordStrength.message}
                              </p>
                              <ul className="grid grid-cols-2 gap-1 text-xs text-gray-500 mt-2">
                                <li className={passwordData.newPassword.length >= 8 ? 'text-green-400' : ''}>✓ Min 8 characters</li>
                                <li className={/[A-Z]/.test(passwordData.newPassword) ? 'text-green-400' : ''}>✓ Uppercase letter</li>
                                <li className={/[0-9]/.test(passwordData.newPassword) ? 'text-green-400' : ''}>✓ Number</li>
                                <li className={/[^a-zA-Z0-9]/.test(passwordData.newPassword) ? 'text-green-400' : ''}>✓ Special character</li>
                              </ul>
                            </div>
                          )}
                        </div>
                        
                        <div>
                          <label className="block text-gray-300 text-sm mb-2">Confirm New Password</label>
                          <div className="relative">
                            <FiCheck className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input
                              type={showConfirmPassword ? "text" : "password"}
                              placeholder="Confirm new password"
                              value={passwordData.confirmPassword}
                              onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                              className="w-full pl-10 pr-12 py-3 rounded-xl glass-effect text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 border border-white/10"
                              required
                            />
                            <button
                              type="button"
                              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                            >
                              {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
                            </button>
                          </div>
                          {passwordData.confirmPassword && passwordData.newPassword !== passwordData.confirmPassword && (
                            <p className="text-red-400 text-xs mt-1">Passwords do not match</p>
                          )}
                          {passwordData.confirmPassword && passwordData.newPassword === passwordData.confirmPassword && passwordData.newPassword && (
                            <p className="text-green-400 text-xs mt-1 flex items-center gap-1">
                              <FiCheck /> Passwords match
                            </p>
                          )}
                        </div>
                        
                        <div className="flex gap-3">
                          <button
                            type="submit"
                            disabled={isLoading}
                            className="flex-1 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold flex items-center justify-center gap-2 hover:shadow-lg transition disabled:opacity-50"
                          >
                            {isLoading ? (
                              <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                            ) : (
                              <><FiSave /> Update Password</>
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setIsChangingPassword(false);
                              setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
                            }}
                            className="px-6 py-3 rounded-xl glass-effect text-white hover:bg-white/10 transition"
                          >
                            Cancel
                          </button>
                        </div>
                      </form>
                    </motion.div>
                  )}
                </AnimatePresence>
                
                {!isChangingPassword && (
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 mt-4">
                    <FiShield className="text-green-400 text-xl" />
                    <div>
                      <p className="text-white text-sm">Password Security</p>
                      <p className="text-gray-400 text-xs">Last updated: {new Date(user.lastPasswordChange || Date.now()).toLocaleDateString()}</p>
                    </div>
                  </div>
                )}
              </div>
              
              {/* Two-Factor Authentication */}
              <div className="glass-effect rounded-2xl p-6">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center">
                      <FiShield className="text-purple-400 text-xl" />
                    </div>
                    <div>
                      <div className="text-white font-medium text-lg">Two-Factor Authentication</div>
                      <div className="text-gray-400 text-sm">Add an extra layer of security to your account</div>
                    </div>
                  </div>
                  <button
                    onClick={() => handleSettingChange('twoFactorAuth')}
                    className={`w-14 h-7 rounded-full transition ${settings.twoFactorAuth ? 'bg-gradient-to-r from-blue-500 to-purple-600' : 'bg-gray-600'} relative shadow-lg`}
                  >
                    <div className={`absolute top-0.5 w-6 h-6 rounded-full bg-white transition shadow-md ${settings.twoFactorAuth ? 'right-0.5' : 'left-0.5'}`} />
                  </button>
                </div>
                
                {settings.twoFactorAuth && (
                  <div className="mt-4 p-4 rounded-xl bg-blue-500/10 border border-blue-500/20">
                    <p className="text-blue-400 text-sm flex items-center gap-2">
                      <FiCheck /> Two-factor authentication is enabled
                    </p>
                    <p className="text-gray-400 text-xs mt-1">Your account is protected with an extra layer of security</p>
                  </div>
                )}
              </div>
              
              {/* Session Management */}
              <div className="glass-effect rounded-2xl p-6">
                <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                  <FiUsers className="text-blue-400" /> Active Sessions
                </h2>
                <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                      <FiSmartphone className="text-green-400" />
                    </div>
                    <div>
                      <div className="text-white font-medium">Current Session</div>
                      <div className="text-gray-400 text-xs">Chrome on Windows - {new Date().toLocaleString()}</div>
                    </div>
                  </div>
                  <span className="px-2 py-1 rounded-full bg-green-500/20 text-green-400 text-xs">Active Now</span>
                </div>
                <button className="w-full mt-4 py-2 rounded-xl glass-effect text-red-400 hover:bg-white/10 transition">
                  Logout All Other Devices
                </button>
              </div>
            </div>
          )}
          
          {/* Notifications Settings Tab */}
          {activeSettingsTab === 'notifications' && (
            <div className="space-y-6">
              <div className="glass-effect rounded-2xl p-6">
                <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                  <FiBell className="text-blue-400" /> Notification Preferences
                </h2>
                
                <div className="space-y-4">
                  {[
                    { key: 'emailNotifications', label: 'Email Notifications', desc: 'Receive email updates about your account', icon: <FiMail /> },
                    { key: 'orderUpdates', label: 'Order Updates', desc: 'Get notified about order status changes', icon: <FiShoppingBag /> },
                    { key: 'promotionalEmails', label: 'Promotional Emails', desc: 'Receive special offers and discounts', icon: <FiStar /> }
                  ].map((item) => (
                    <div key={item.key} className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
                          {item.icon}
                        </div>
                        <div>
                          <div className="text-white font-medium">{item.label}</div>
                          <div className="text-gray-400 text-sm">{item.desc}</div>
                        </div>
                      </div>
                      <button
                        onClick={() => handleSettingChange(item.key)}
                        className={`w-12 h-6 rounded-full transition ${settings[item.key] ? 'bg-gradient-to-r from-blue-500 to-purple-600' : 'bg-gray-600'} relative`}
                      >
                        <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition ${settings[item.key] ? 'right-0.5' : 'left-0.5'}`} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Push Notifications */}
              <div className="glass-effect rounded-2xl p-6">
                <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                  <FiSmartphone className="text-blue-400" /> Push Notifications
                </h2>
                <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                  <div>
                    <div className="text-white font-medium">Browser Notifications</div>
                    <div className="text-gray-400 text-sm">Receive real-time updates in your browser</div>
                  </div>
                  <button className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm">
                    Enable
                  </button>
                </div>
              </div>
            </div>
          )}
          
          {/* Data & Privacy Tab */}
          {activeSettingsTab === 'data' && (
            <div className="space-y-6">
              {/* Data Management */}
              <div className="glass-effect rounded-2xl p-6">
                <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                  <FiDatabase className="text-blue-400" /> Data Management
                </h2>
                
                <div className="space-y-4">
                  <button
                    onClick={exportData}
                    className="w-full flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition"
                  >
                    <div className="flex items-center gap-3">
                      <FiDownload className="text-green-400 text-xl" />
                      <div className="text-left">
                        <div className="text-white font-medium">Export All Data</div>
                        <div className="text-gray-400 text-sm">Download a copy of your data</div>
                      </div>
                    </div>
                    <FiArrowLeft className="text-gray-400 rotate-180" />
                  </button>
                  
                  <label className="w-full flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition cursor-pointer">
                    <div className="flex items-center gap-3">
                      <FiUpload className="text-blue-400 text-xl" />
                      <div>
                        <div className="text-white font-medium">Import Settings</div>
                        <div className="text-gray-400 text-sm">Restore settings from backup</div>
                      </div>
                    </div>
                    <input type="file" accept=".json" onChange={importData} className="hidden" />
                    <FiArrowLeft className="text-gray-400 rotate-180" />
                  </label>
                  
                  <button
                    onClick={() => setShowDataModal(true)}
                    className="w-full flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition"
                  >
                    <div className="flex items-center gap-3">
                      <FiTrash2 className="text-red-400 text-xl" />
                      <div>
                        <div className="text-white font-medium">Clear All Data</div>
                        <div className="text-gray-400 text-sm">Reset all application data</div>
                      </div>
                    </div>
                    <FiArrowLeft className="text-gray-400 rotate-180" />
                  </button>
                </div>
              </div>
              
              {/* Backup Info */}
              <div className="glass-effect rounded-2xl p-6">
                <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                  <FiRefreshCw className="text-blue-400" /> Backup Information
                </h2>
                <div className="p-4 rounded-xl bg-white/5">
                  <div className="flex items-center gap-3">
                    <FiCalendar className="text-blue-400" />
                    <div>
                      <div className="text-white text-sm">Last Backup</div>
                      <div className="text-gray-400 text-xs">
                        {backupDate ? backupDate.toLocaleString() : 'Never backed up'}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={updateLastBackup}
                    className="mt-4 w-full py-2 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm"
                  >
                    Create Backup Now
                  </button>
                </div>
              </div>
              
              {/* Privacy Policy */}
              <div className="glass-effect rounded-2xl p-6">
                <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                  <FiShield className="text-blue-400" /> Privacy & Legal
                </h2>
                <div className="space-y-3">
                  <button className="w-full text-left p-3 rounded-xl bg-white/5 hover:bg-white/10 transition text-gray-300">
                    Privacy Policy
                  </button>
                  <button className="w-full text-left p-3 rounded-xl bg-white/5 hover:bg-white/10 transition text-gray-300">
                    Terms of Service
                  </button>
                  <button className="w-full text-left p-3 rounded-xl bg-white/5 hover:bg-white/10 transition text-gray-300">
                    Cookie Preferences
                  </button>
                </div>
              </div>
            </div>
          )}
          
          {/* Appearance Tab */}
          {activeSettingsTab === 'appearance' && (
            <div className="space-y-6">
              <div className="glass-effect rounded-2xl p-6">
                <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                  <FiMoon className="text-blue-400" /> Theme Settings
                </h2>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                    <div className="flex items-center gap-3">
                      {settings.darkMode ? <FiMoon className="text-purple-400 text-xl" /> : <FiSun className="text-yellow-400 text-xl" />}
                      <div>
                        <div className="text-white font-medium">Dark Mode</div>
                        <div className="text-gray-400 text-sm">Switch between light and dark theme</div>
                      </div>
                    </div>
                    <button
                      onClick={toggleDarkMode}
                      className={`w-12 h-6 rounded-full transition ${settings.darkMode ? 'bg-gradient-to-r from-blue-500 to-purple-600' : 'bg-gray-600'} relative shadow-md`}
                    >
                      <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition ${settings.darkMode ? 'right-0.5' : 'left-0.5'}`} />
                    </button>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                    <div className="flex items-center gap-3">
                      <FiEye className="text-blue-400 text-xl" />
                      <div>
                        <div className="text-white font-medium">High Contrast</div>
                        <div className="text-gray-400 text-sm">Increase color contrast for better visibility</div>
                      </div>
                    </div>
                    <button
                      onClick={() => handleSettingChange('highContrast')}
                      className={`w-12 h-6 rounded-full transition ${settings.highContrast ? 'bg-gradient-to-r from-blue-500 to-purple-600' : 'bg-gray-600'} relative`}
                    >
                      <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition ${settings.highContrast ? 'right-0.5' : 'left-0.5'}`} />
                    </button>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                    <div className="flex items-center gap-3">
                      <FiTrendingUp className="text-blue-400 text-xl" />
                      <div>
                        <div className="text-white font-medium">Reduced Motion</div>
                        <div className="text-gray-400 text-sm">Minimize animations and transitions</div>
                      </div>
                    </div>
                    <button
                      onClick={() => handleSettingChange('reducedMotion')}
                      className={`w-12 h-6 rounded-full transition ${settings.reducedMotion ? 'bg-gradient-to-r from-blue-500 to-purple-600' : 'bg-gray-600'} relative`}
                    >
                      <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition ${settings.reducedMotion ? 'right-0.5' : 'left-0.5'}`} />
                    </button>
                  </div>
                </div>
              </div>
              
              {/* Color Theme Preview */}
              <div className="glass-effect rounded-2xl p-6">
                <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                  <FiStar className="text-blue-400" /> Color Theme
                </h2>
                <div className="grid grid-cols-5 gap-2">
                  {['#3B82F6', '#8B5CF6', '#EC4899', '#10B981', '#F59E0B'].map((color, i) => (
                    <button
                      key={i}
                      className="h-12 rounded-xl transition hover:scale-105"
                      style={{ backgroundColor: color }}
                      onClick={() => toast.success('Theme color changed!')}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
      
      {/* Delete Account Modal */}
      <AnimatePresence>
        {showDeleteModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowDeleteModal(false)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 50 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-effect rounded-2xl max-w-md w-full p-6"
            >
              <div className="text-center mb-6">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-500/20 flex items-center justify-center">
                  <FiTrash2 className="text-3xl text-red-400" />
                </div>
                <h3 className="text-2xl font-bold text-white">Delete Account?</h3>
                <p className="text-gray-400 mt-2">This action cannot be undone. All your data will be permanently deleted.</p>
                <p className="text-red-400 text-sm mt-4 font-semibold">Are you absolutely sure?</p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowDeleteModal(false)}
                  className="flex-1 py-3 rounded-xl glass-effect text-white font-semibold hover:bg-white/10 transition"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDeleteAccount}
                  disabled={isLoading}
                  className="flex-1 py-3 rounded-xl bg-gradient-to-r from-red-500 to-pink-600 text-white font-semibold flex items-center justify-center gap-2 hover:shadow-lg transition disabled:opacity-50"
                >
                  {isLoading ? (
                    <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>Yes, Delete</>
                  )}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Clear Data Modal */}
      <AnimatePresence>
        {showDataModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowDataModal(false)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 50 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-effect rounded-2xl max-w-md w-full p-6"
            >
              <div className="text-center mb-6">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-orange-500/20 flex items-center justify-center">
                  <FiAlertCircle className="text-3xl text-orange-400" />
                </div>
                <h3 className="text-2xl font-bold text-white">Clear All Data?</h3>
                <p className="text-gray-400 mt-2">This will reset all your preferences and settings.</p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowDataModal(false)}
                  className="flex-1 py-3 rounded-xl glass-effect text-white font-semibold"
                >
                  Cancel
                </button>
                <button
                  onClick={clearAllData}
                  className="flex-1 py-3 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 text-white font-semibold"
                >
                  Clear Data
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};