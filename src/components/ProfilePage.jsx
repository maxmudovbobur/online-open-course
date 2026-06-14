import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiUser, FiMail, FiPhone, FiMapPin, FiSave, FiArrowLeft,
  FiLock, FiCamera, FiTrash2, FiShield, FiPackage, FiHeart,
  FiLogOut, FiCheckCircle, FiAlertCircle, FiEdit2, FiX,
  FiEye, FiEyeOff, FiUpload, FiUserCheck, FiAward, FiShoppingBag,
  FiClock, FiCalendar, FiDollarSign, FiTrendingUp, FiStar
} from 'react-icons/fi';
import { useAuth } from '../hooks/useAuth';
import toast from 'react-hot-toast';

export const ProfilePage = ({ onNavigate }) => {
  const { user, updateProfile, changePassword, deleteAccount, logout } = useAuth();
  const fileInputRef = useRef(null);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zipCode: '',
    avatar: '',
  });
  
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [activeTab, setActiveTab] = useState('profile');
  const [isEditing, setIsEditing] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState({ score: 0, message: '', color: '', width: 0 });
  const [orders, setOrders] = useState([]);
  
  // User ma'lumotlarini yuklash
  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
        address: user.address || '',
        city: user.city || '',
        zipCode: user.zipCode || '',
        avatar: user.avatar || '',
      });
    }
  }, [user]);
  
  // Orderlarni yuklash
  useEffect(() => {
    if (user && user.id) {
      const savedOrders = JSON.parse(localStorage.getItem('orders') || '[]');
      const userOrders = savedOrders.filter(o => o.userId === user.id);
      setOrders(userOrders);
    }
  }, [user]);
  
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
  
  // Profile update
  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const success = updateProfile(formData);
    if (success) {
      setIsEditing(false);
    }
    setIsLoading(false);
  };
  
  // Password change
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
    }
    setIsLoading(false);
  };
  
  // Avatar upload
  const handleAvatarUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        toast.error('Image size must be less than 2MB');
        return;
      }
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, avatar: reader.result }));
        toast.success('Avatar updated! Click Save to apply');
      };
      reader.readAsDataURL(file);
    }
  };
  
  // Delete account
  const handleDeleteAccount = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    deleteAccount();
    logout();
    onNavigate('home');
    setIsLoading(false);
    toast.success('Account deleted successfully');
  };
  
  // Calculate profile completeness
  const profileFields = ['name', 'email', 'phone', 'address', 'city', 'zipCode'];
  const filledFields = profileFields.filter(field => formData[field] && formData[field].trim() !== '');
  const completeness = (filledFields.length / profileFields.length) * 100;
  
  // Calculate stats
  const totalSpent = orders.reduce((sum, order) => sum + (order.total || 0), 0);
  const orderCount = orders.length;
  const wishlistCount = JSON.parse(localStorage.getItem('wishlist') || '[]').length;
  
  // Get last order date
  const lastOrderDate = orders.length > 0 
    ? new Date(Math.max(...orders.map(o => new Date(o.date)))).toLocaleDateString()
    : 'No orders yet';
  
  if (!user) {
    return (
      <div className="pt-32 pb-20 min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }} 
          animate={{ opacity: 1, scale: 1 }} 
          className="text-center max-w-md"
        >
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 flex items-center justify-center">
            <FiUser className="text-4xl text-blue-400" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Please Login First</h2>
          <p className="text-gray-400 mb-6">Sign in to view and manage your profile</p>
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
      <div className="container mx-auto px-4 max-w-5xl">
        {/* Navigation */}
        <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
          <button 
            onClick={() => onNavigate('home')} 
            className="flex items-center gap-2 text-gray-400 hover:text-white transition group"
          >
            <FiArrowLeft className="group-hover:-translate-x-1 transition" /> Back to Home
          </button>
          <button 
            onClick={logout} 
            className="flex items-center gap-2 text-red-400 hover:text-red-300 transition"
          >
            <FiLogOut /> Logout
          </button>
        </div>
        
        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-8 border-b border-white/10">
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
          className="glass-effect rounded-3xl p-6 md:p-8"
        >
          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <div>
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
                    title="Upload avatar"
                  >
                    <FiCamera size={14} className="text-white" />
                  </button>
                  <input 
                    ref={fileInputRef} 
                    type="file" 
                    accept="image/*" 
                    onChange={handleAvatarUpload} 
                    className="hidden" 
                  />
                </div>
                <h1 className="text-2xl font-bold text-white">{user.name}</h1>
                <p className="text-gray-400 text-sm mt-1">
                  Member since {new Date(user.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </p>
                {user.role === 'admin' && (
                  <span className="inline-block mt-2 px-3 py-1 rounded-full text-xs bg-yellow-500/20 text-yellow-400">
                    Administrator
                  </span>
                )}
              </div>
              
              {/* Quick Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="glass-effect rounded-xl p-4 text-center">
                  <FiShoppingBag className="text-blue-400 text-xl mx-auto mb-2" />
                  <div className="text-2xl font-bold text-white">{orderCount}</div>
                  <div className="text-gray-400 text-sm">Total Orders</div>
                </div>
                <div className="glass-effect rounded-xl p-4 text-center">
                  <FiDollarSign className="text-green-400 text-xl mx-auto mb-2" />
                  <div className="text-2xl font-bold text-white">${totalSpent.toFixed(2)}</div>
                  <div className="text-gray-400 text-sm">Total Spent</div>
                </div>
                <div className="glass-effect rounded-xl p-4 text-center">
                  <FiHeart className="text-pink-400 text-xl mx-auto mb-2" />
                  <div className="text-2xl font-bold text-white">{wishlistCount}</div>
                  <div className="text-gray-400 text-sm">Wishlist</div>
                </div>
                <div className="glass-effect rounded-xl p-4 text-center">
                  <FiStar className="text-yellow-400 text-xl mx-auto mb-2" />
                  <div className="text-2xl font-bold text-white">
                    {orderCount > 0 ? Math.floor(totalSpent / orderCount / 10) + 1 : 0}
                  </div>
                  <div className="text-gray-400 text-sm">Loyalty Level</div>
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
                        className="w-full pl-10 pr-4 py-3 rounded-xl glass-effect text-white disabled:opacity-70 focus:outline-none focus:border-blue-500 border border-white/10"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-gray-300 text-sm mb-2">Email Address</label>
                    <div className="relative">
                      <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        disabled={!isEditing}
                        className="w-full pl-10 pr-4 py-3 rounded-xl glass-effect text-white disabled:opacity-70 focus:outline-none focus:border-blue-500 border border-white/10"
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
                        placeholder="+998 90 123 45 67"
                        className="w-full pl-10 pr-4 py-3 rounded-xl glass-effect text-white disabled:opacity-70 focus:outline-none focus:border-blue-500 border border-white/10"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-gray-300 text-sm mb-2">Street Address</label>
                    <div className="relative">
                      <FiMapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        disabled={!isEditing}
                        placeholder="123 Main Street"
                        className="w-full pl-10 pr-4 py-3 rounded-xl glass-effect text-white disabled:opacity-70 focus:outline-none focus:border-blue-500 border border-white/10"
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-300 text-sm mb-2">City</label>
                      <input
                        type="text"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        disabled={!isEditing}
                        placeholder="Tashkent"
                        className="w-full px-4 py-3 rounded-xl glass-effect text-white disabled:opacity-70 focus:outline-none focus:border-blue-500 border border-white/10"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-300 text-sm mb-2">Zip / Postal Code</label>
                      <input
                        type="text"
                        value={formData.zipCode}
                        onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
                        disabled={!isEditing}
                        placeholder="100000"
                        className="w-full px-4 py-3 rounded-xl glass-effect text-white disabled:opacity-70 focus:outline-none focus:border-blue-500 border border-white/10"
                      />
                    </div>
                  </div>
                </div>
                
                <div className="flex gap-3 mt-8">
                  {!isEditing ? (
                    <button
                      type="button"
                      onClick={() => setIsEditing(true)}
                      className="flex-1 py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold flex items-center justify-center gap-2 hover:shadow-lg transition"
                    >
                      <FiEdit2 /> Edit Profile
                    </button>
                  ) : (
                    <>
                      <button
                        type="submit"
                        disabled={isLoading}
                        className="flex-1 py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold flex items-center justify-center gap-2 hover:shadow-lg transition disabled:opacity-50"
                      >
                        {isLoading ? (
                          <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                        ) : (
                          <><FiSave /> Save Changes</>
                        )}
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
                        className="px-6 py-3 rounded-full glass-effect text-white hover:bg-white/10 transition"
                      >
                        Cancel
                      </button>
                    </>
                  )}
                </div>
              </form>
            </div>
          )}
          
          {/* Security Tab */}
          {activeTab === 'security' && (
            <div>
              <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <FiLock className="text-blue-400" /> Security Settings
              </h2>
              
              <form onSubmit={handlePasswordChange} className="space-y-5">
                <div>
                  <label className="block text-gray-300 text-sm mb-2">Current Password</label>
                  <div className="relative">
                    <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type={showCurrentPassword ? "text" : "password"}
                      value={passwordData.currentPassword}
                      onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                      className="w-full pl-10 pr-12 py-3 rounded-xl glass-effect text-white focus:outline-none focus:border-blue-500 border border-white/10"
                      placeholder="Enter current password"
                      required
                    />
                    <button 
                      type="button" 
                      onClick={() => setShowCurrentPassword(!showCurrentPassword)} 
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition"
                    >
                      {showCurrentPassword ? <FiEyeOff /> : <FiEye />}
                    </button>
                  </div>
                </div>
                
                <div>
                  <label className="block text-gray-300 text-sm mb-2">New Password</label>
                  <input
                    type={showNewPassword ? "text" : "password"}
                    value={passwordData.newPassword}
                    onChange={(e) => {
                      setPasswordData({ ...passwordData, newPassword: e.target.value });
                      checkPasswordStrength(e.target.value);
                    }}
                    className="w-full px-4 py-3 rounded-xl glass-effect text-white focus:outline-none focus:border-blue-500 border border-white/10"
                    placeholder="Enter new password"
                    required
                  />
                  {passwordData.newPassword && (
                    <div className="mt-2">
                      <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                        <div className={`h-full ${passwordStrength.color}`} style={{ width: `${passwordStrength.width}%` }} />
                      </div>
                      <p className={`text-xs mt-1 ${passwordStrength.color.replace('bg-', 'text-')}`}>
                        Password strength: {passwordStrength.message}
                      </p>
                    </div>
                  )}
                </div>
                
                <div>
                  <label className="block text-gray-300 text-sm mb-2">Confirm New Password</label>
                  <div className="relative">
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      value={passwordData.confirmPassword}
                      onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl glass-effect text-white focus:outline-none focus:border-blue-500 border border-white/10"
                      placeholder="Confirm new password"
                      required
                    />
                    <button 
                      type="button" 
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)} 
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition"
                    >
                      {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
                    </button>
                  </div>
                  {passwordData.confirmPassword && passwordData.newPassword !== passwordData.confirmPassword && (
                    <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                      <FiAlertCircle size={12} /> Passwords do not match
                    </p>
                  )}
                  {passwordData.confirmPassword && passwordData.newPassword === passwordData.confirmPassword && passwordData.newPassword && (
                    <p className="text-green-400 text-xs mt-1 flex items-center gap-1">
                      <FiCheckCircle size={12} /> Passwords match
                    </p>
                  )}
                </div>
                
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold flex items-center justify-center gap-2 hover:shadow-lg transition disabled:opacity-50"
                >
                  {isLoading ? (
                    <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                  ) : (
                    <><FiLock /> Update Password</>
                  )}
                </button>
              </form>
              
              {/* Danger Zone */}
              <div className="mt-8 pt-6 border-t border-red-500/30">
                <h3 className="text-lg font-semibold text-red-400 mb-3 flex items-center gap-2">
                  <FiAlertCircle /> Danger Zone
                </h3>
                <p className="text-gray-400 text-sm mb-4">
                  Once you delete your account, there is no going back. All your data will be permanently removed.
                </p>
                <button 
                  onClick={() => setShowDeleteModal(true)} 
                  className="px-6 py-2 rounded-full bg-red-500/20 text-red-400 hover:bg-red-500/30 transition flex items-center gap-2"
                >
                  <FiTrash2 /> Delete Account
                </button>
              </div>
            </div>
          )}
          
          {/* Activity Tab */}
          {activeTab === 'activity' && (
            <div>
              <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <FiUserCheck className="text-blue-400" /> Recent Activity
              </h2>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-4 glass-effect rounded-xl">
                  <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center">
                    <FiPackage className="text-blue-400 text-xl" />
                  </div>
                  <div className="flex-1">
                    <p className="text-white font-medium">Last Order</p>
                    <p className="text-gray-400 text-sm">{lastOrderDate}</p>
                  </div>
                  <button 
                    onClick={() => onNavigate('orders')}
                    className="px-4 py-2 rounded-lg glass-effect text-white text-sm hover:bg-white/10 transition"
                  >
                    View All
                  </button>
                </div>
                
                <div className="flex items-center gap-3 p-4 glass-effect rounded-xl">
                  <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center">
                    <FiCalendar className="text-green-400 text-xl" />
                  </div>
                  <div className="flex-1">
                    <p className="text-white font-medium">Account Created</p>
                    <p className="text-gray-400 text-sm">
                      {new Date(user.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 p-4 glass-effect rounded-xl">
                  <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center">
                    <FiHeart className="text-purple-400 text-xl" />
                  </div>
                  <div className="flex-1">
                    <p className="text-white font-medium">Wishlist Items</p>
                    <p className="text-gray-400 text-sm">{wishlistCount} items saved</p>
                  </div>
                  <button 
                    onClick={() => onNavigate('wishlist')}
                    className="px-4 py-2 rounded-lg glass-effect text-white text-sm hover:bg-white/10 transition"
                  >
                    View
                  </button>
                </div>
                
                <div className="flex items-center gap-3 p-4 glass-effect rounded-xl">
                  <div className="w-12 h-12 rounded-full bg-yellow-500/20 flex items-center justify-center">
                    <FiTrendingUp className="text-yellow-400 text-xl" />
                  </div>
                  <div className="flex-1">
                    <p className="text-white font-medium">Total Spent</p>
                    <p className="text-gray-400 text-sm">${totalSpent.toFixed(2)} across {orderCount} orders</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 grid grid-cols-2 gap-3">
                <button 
                  onClick={() => onNavigate('orders')} 
                  className="py-3 rounded-xl glass-effect text-white hover:bg-white/10 transition flex items-center justify-center gap-2"
                >
                  <FiPackage /> My Orders
                </button>
                <button 
                  onClick={() => onNavigate('wishlist')} 
                  className="py-3 rounded-xl glass-effect text-white hover:bg-white/10 transition flex items-center justify-center gap-2"
                >
                  <FiHeart /> Wishlist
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
                <p className="text-gray-400 mt-2">
                  This action cannot be undone. All your data including orders, wishlist, and profile information will be permanently deleted.
                </p>
                <p className="text-red-400 text-sm mt-4 font-semibold">
                  Are you absolutely sure?
                </p>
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
    </div>
  );
};