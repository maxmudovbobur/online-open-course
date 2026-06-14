import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiUser, FiMail, FiPhone, FiMapPin, FiSave, FiArrowLeft,
  FiLock, FiCamera, FiTrash2, FiShield, FiPackage, FiHeart,
  FiLogOut, FiCheckCircle, FiAlertCircle, FiEdit2, FiX,
  FiEye, FiEyeOff, FiUpload, FiUserCheck, FiAward
} from 'react-icons/fi';
import { useAuth } from '../hooks/useAuth';
import toast from 'react-hot-toast';

export const ProfilePage = ({ onNavigate }) => {
  const { user, updateProfile, changePassword, deleteAccount, logout } = useAuth();
  const fileInputRef = useRef(null);
  
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || '',
    city: user?.city || '',
    zipCode: user?.zipCode || '',
    avatar: user?.avatar || '',
  });
  
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  
  const [showPassword, setShowPassword] = useState(false);
  const [activeTab, setActiveTab] = useState('profile');
  const [isEditing, setIsEditing] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState({ score: 0, message: '' });
  
  // Password strength checker
  const checkPasswordStrength = (password) => {
    let score = 0;
    if (password.length >= 8) score++;
    if (password.match(/[a-z]/)) score++;
    if (password.match(/[A-Z]/)) score++;
    if (password.match(/[0-9]/)) score++;
    if (password.match(/[^a-zA-Z0-9]/)) score++;
    
    const messages = ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong'];
    const colors = ['text-red-400', 'text-red-400', 'text-yellow-400', 'text-green-400', 'text-green-400'];
    
    setPasswordStrength({ 
      score, 
      message: messages[score - 1] || 'Very Weak',
      color: colors[score - 1] || 'text-red-400',
      width: (score / 5) * 100
    });
  };
  
  const handleProfileUpdate = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      updateProfile(formData);
      setIsLoading(false);
      setIsEditing(false);
      toast.success('Profile updated successfully!');
    }, 500);
  };
  
  const handlePasswordChange = (e) => {
    e.preventDefault();
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error('New passwords do not match');
      return;
    }
    if (passwordStrength.score < 3) {
      toast.error('Please use a stronger password');
      return;
    }
    
    setIsLoading(true);
    setTimeout(() => {
      changePassword(passwordData.currentPassword, passwordData.newPassword);
      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setIsLoading(false);
      toast.success('Password changed successfully!');
    }, 500);
  };
  
  const handleAvatarUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, avatar: reader.result }));
        toast.success('Avatar updated!');
      };
      reader.readAsDataURL(file);
    }
  };
  
  const handleDeleteAccount = () => {
    setIsLoading(true);
    setTimeout(() => {
      deleteAccount();
      logout();
      onNavigate('home');
      setIsLoading(false);
      toast.success('Account deleted successfully');
    }, 1000);
  };
  
  // Calculate profile completeness
  const profileFields = ['name', 'email', 'phone', 'address', 'city', 'zipCode'];
  const filledFields = profileFields.filter(field => formData[field]).length;
  const completeness = (filledFields / profileFields.length) * 100;
  
  if (!user) {
    return (
      <div className="pt-32 pb-20 min-h-screen flex items-center justify-center">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center max-w-md">
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 flex items-center justify-center">
            <FiUser className="text-4xl text-blue-400" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Please Login First</h2>
          <p className="text-gray-400 mb-6">Sign in to view and manage your profile</p>
          <button onClick={() => onNavigate('login')} className="px-6 py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white">
            Login Now
          </button>
        </motion.div>
      </div>
    );
  }
  
  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Navigation */}
        <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
          <button onClick={() => onNavigate('home')} className="flex items-center gap-2 text-gray-400 hover:text-white transition group">
            <FiArrowLeft className="group-hover:-translate-x-1 transition" /> Back to Home
          </button>
          <button onClick={logout} className="flex items-center gap-2 text-red-400 hover:text-red-300 transition">
            <FiLogOut /> Logout
          </button>
        </div>
        
        {/* Tabs */}
        <div className="flex gap-2 mb-8 border-b border-white/10">
          {[
            { id: 'profile', label: 'Profile Info', icon: <FiUser /> },
            { id: 'security', label: 'Security', icon: <FiShield /> },
            { id: 'activity', label: 'Activity', icon: <FiUserCheck /> },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 flex items-center gap-2 transition-all ${
                activeTab === tab.id 
                  ? 'text-blue-400 border-b-2 border-blue-400' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>
        
        {/* Profile Completeness Meter */}
        <div className="mb-6">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-400">Profile Completeness</span>
            <span className="text-white">{Math.round(completeness)}%</span>
          </div>
          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${completeness}%` }}
              className="h-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"
            />
          </div>
        </div>
        
        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-effect rounded-3xl p-8"
        >
          {activeTab === 'profile' && (
            <>
              {/* Avatar Section */}
              <div className="text-center mb-8">
                <div className="relative inline-block">
                  <div className="w-28 h-28 mx-auto mb-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center overflow-hidden">
                    {formData.avatar ? (
                      <img src={formData.avatar} alt="Avatar" className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-4xl text-white">{user.name?.[0]?.toUpperCase()}</span>
                    )}
                  </div>
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="absolute bottom-2 right-2 p-2 rounded-full glass-effect hover:bg-white/20 transition"
                  >
                    <FiCamera size={14} className="text-white" />
                  </button>
                  <input ref={fileInputRef} type="file" accept="image/*" onChange={handleAvatarUpload} className="hidden" />
                </div>
                <h1 className="text-2xl font-bold text-white">{user.name}</h1>
                <p className="text-gray-400">Member since {new Date(user.createdAt).toLocaleDateString()}</p>
              </div>
              
              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="glass-effect rounded-xl p-3 text-center">
                  <div className="text-2xl font-bold text-white">{user.ordersCount || 0}</div>
                  <div className="text-gray-400 text-sm">Orders</div>
                </div>
                <div className="glass-effect rounded-xl p-3 text-center">
                  <div className="text-2xl font-bold text-white">${user.totalSpent?.toFixed(2) || '0'}</div>
                  <div className="text-gray-400 text-sm">Total Spent</div>
                </div>
              </div>
              
              {/* Profile Form */}
              <form onSubmit={handleProfileUpdate}>
                <div className="space-y-4">
                  <div>
                    <label className="block text-gray-300 text-sm mb-2">Full Name</label>
                    <div className="relative">
                      <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        disabled={!isEditing}
                        className="w-full pl-10 pr-4 py-3 rounded-xl glass-effect text-white disabled:opacity-70"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-gray-300 text-sm mb-2">Email</label>
                    <div className="relative">
                      <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        disabled={!isEditing}
                        className="w-full pl-10 pr-4 py-3 rounded-xl glass-effect text-white disabled:opacity-70"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-gray-300 text-sm mb-2">Phone Number</label>
                    <div className="relative">
                      <FiPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        disabled={!isEditing}
                        className="w-full pl-10 pr-4 py-3 rounded-xl glass-effect text-white disabled:opacity-70"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-gray-300 text-sm mb-2">Address</label>
                    <div className="relative">
                      <FiMapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        disabled={!isEditing}
                        className="w-full pl-10 pr-4 py-3 rounded-xl glass-effect text-white disabled:opacity-70"
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-300 text-sm mb-2">City</label>
                      <input
                        type="text"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        disabled={!isEditing}
                        className="w-full px-4 py-3 rounded-xl glass-effect text-white disabled:opacity-70"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-300 text-sm mb-2">Zip Code</label>
                      <input
                        type="text"
                        value={formData.zipCode}
                        onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
                        disabled={!isEditing}
                        className="w-full px-4 py-3 rounded-xl glass-effect text-white disabled:opacity-70"
                      />
                    </div>
                  </div>
                </div>
                
                <div className="flex gap-3 mt-6">
                  {!isEditing ? (
                    <button
                      type="button"
                      onClick={() => setIsEditing(true)}
                      className="flex-1 py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold flex items-center justify-center gap-2"
                    >
                      <FiEdit2 /> Edit Profile
                    </button>
                  ) : (
                    <>
                      <button
                        type="submit"
                        disabled={isLoading}
                        className="flex-1 py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold flex items-center justify-center gap-2"
                      >
                        {isLoading ? <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" /> : <><FiSave /> Save Changes</>}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setIsEditing(false);
                          setFormData({
                            name: user.name,
                            email: user.email,
                            phone: user.phone || '',
                            address: user.address || '',
                            city: user.city || '',
                            zipCode: user.zipCode || '',
                            avatar: user.avatar || '',
                          });
                        }}
                        className="px-6 py-3 rounded-full glass-effect text-white"
                      >
                        Cancel
                      </button>
                    </>
                  )}
                </div>
              </form>
            </>
          )}
          
          {activeTab === 'security' && (
            <div>
              <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <FiLock /> Change Password
              </h2>
              
              <form onSubmit={handlePasswordChange} className="space-y-5">
                <div>
                  <label className="block text-gray-300 text-sm mb-2">Current Password</label>
                  <div className="relative">
                    <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type={showPassword ? "text" : "password"}
                      value={passwordData.currentPassword}
                      onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                      className="w-full pl-10 pr-12 py-3 rounded-xl glass-effect text-white"
                      required
                    />
                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                      {showPassword ? <FiEyeOff /> : <FiEye />}
                    </button>
                  </div>
                </div>
                
                <div>
                  <label className="block text-gray-300 text-sm mb-2">New Password</label>
                  <input
                    type="password"
                    value={passwordData.newPassword}
                    onChange={(e) => {
                      setPasswordData({ ...passwordData, newPassword: e.target.value });
                      checkPasswordStrength(e.target.value);
                    }}
                    className="w-full px-4 py-3 rounded-xl glass-effect text-white"
                    required
                  />
                  {passwordData.newPassword && (
                    <div className="mt-2">
                      <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                        <div className={`h-full ${passwordStrength.color.replace('text-', 'bg-')}`} style={{ width: `${passwordStrength.width}%` }} />
                      </div>
                      <p className={`text-xs mt-1 ${passwordStrength.color}`}>Strength: {passwordStrength.message}</p>
                    </div>
                  )}
                </div>
                
                <div>
                  <label className="block text-gray-300 text-sm mb-2">Confirm New Password</label>
                  <input
                    type="password"
                    value={passwordData.confirmPassword}
                    onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl glass-effect text-white"
                    required
                  />
                  {passwordData.confirmPassword && passwordData.newPassword !== passwordData.confirmPassword && (
                    <p className="text-red-400 text-xs mt-1">Passwords do not match</p>
                  )}
                </div>
                
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold"
                >
                  {isLoading ? <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin mx-auto" /> : 'Update Password'}
                </button>
              </form>
              
              <div className="mt-8 pt-6 border-t border-white/10">
                <h3 className="text-lg font-semibold text-red-400 mb-3 flex items-center gap-2">
                  <FiTrash2 /> Danger Zone
                </h3>
                <p className="text-gray-400 text-sm mb-4">Once you delete your account, there is no going back.</p>
                <button onClick={() => setShowDeleteModal(true)} className="px-6 py-2 rounded-full bg-red-500/20 text-red-400 hover:bg-red-500/30 transition">
                  Delete Account
                </button>
              </div>
            </div>
          )}
          
          {activeTab === 'activity' && (
            <div>
              <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <FiUserCheck /> Recent Activity
              </h2>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 glass-effect rounded-xl">
                  <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
                    <FiPackage className="text-blue-400" />
                  </div>
                  <div className="flex-1">
                    <p className="text-white text-sm">Last order placed</p>
                    <p className="text-gray-400 text-xs">{new Date(user.lastOrderDate || Date.now()).toLocaleDateString()}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 p-3 glass-effect rounded-xl">
                  <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                    <FiCheckCircle className="text-green-400" />
                  </div>
                  <div className="flex-1">
                    <p className="text-white text-sm">Account created</p>
                    <p className="text-gray-400 text-xs">{new Date(user.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 p-3 glass-effect rounded-xl">
                  <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center">
                    <FiHeart className="text-purple-400" />
                  </div>
                  <div className="flex-1">
                    <p className="text-white text-sm">Wishlist items</p>
                    <p className="text-gray-400 text-xs">{JSON.parse(localStorage.getItem('wishlist') || '[]').length} items saved</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-6">
                <button onClick={() => onNavigate('orders')} className="w-full py-3 rounded-xl glass-effect text-white hover:bg-white/10 transition flex items-center justify-center gap-2">
                  <FiPackage /> View All Orders
                </button>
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
              className="glass-effect rounded-3xl max-w-md w-full p-6"
            >
              <div className="text-center mb-6">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-500/20 flex items-center justify-center">
                  <FiTrash2 className="text-3xl text-red-400" />
                </div>
                <h3 className="text-2xl font-bold text-white">Delete Account?</h3>
                <p className="text-gray-400 mt-2">This action cannot be undone. All your data will be permanently deleted.</p>
              </div>
              <div className="flex gap-3">
                <button onClick={() => setShowDeleteModal(false)} className="flex-1 py-3 rounded-xl glass-effect text-white font-semibold">
                  Cancel
                </button>
                <button onClick={handleDeleteAccount} disabled={isLoading} className="flex-1 py-3 rounded-xl bg-gradient-to-r from-red-500 to-pink-600 text-white font-semibold">
                  {isLoading ? <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin mx-auto" /> : 'Yes, Delete'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};


// useAuth.js ichiga qo'shing

const changePassword = useCallback((oldPassword, newPassword) => {
  if (!user) return false;
  
  if (user.password !== oldPassword) {
    toast.error('Current password is incorrect!');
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

// return ichiga qo'shing
return {
  user,
  register,
  login,
  logout,
  updateProfile,
  changePassword,  // <--- QO'SHING
  deleteAccount,   // <--- QO'SHING
  isAuthenticated: !!user,
  isAdmin: user?.email === 'admin@globalshop.com'
};