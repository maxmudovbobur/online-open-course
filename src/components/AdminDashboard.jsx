// src/components/AdminDashboard.jsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';
import { 
  FiUsers, FiShoppingBag, FiDollarSign, FiTrendingUp, 
  FiShield, FiMenu, FiX, FiHome, FiSettings, FiLogOut,
  FiEdit2, FiTrash2, FiUserCheck, FiUserX, FiBarChart2,
  FiPackage, FiCreditCard, FiStar, FiActivity
} from 'react-icons/fi';

export const AdminDashboard = ({ onNavigate }) => {
  const { user, getAllUsers, deleteUser, updateUserRole, logout, isAdmin } = useAuth();
  const [users, setUsers] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isAdmin()) {
      const allUsers = getAllUsers();
      setUsers(allUsers || []);
    }
    setLoading(false);
  }, [getAllUsers, isAdmin]);

  // Admin emasligini tekshirish
  if (!isAdmin() && !loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="glass-effect rounded-2xl p-8 text-center max-w-md"
        >
          <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-red-500/20 flex items-center justify-center">
            <FiShield className="text-4xl text-red-400" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Access Denied</h2>
          <p className="text-gray-400 mb-6">You don't have admin privileges.</p>
          <button
            onClick={() => onNavigate('home')}
            className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg text-white font-semibold"
          >
            Go to Home
          </button>
        </motion.div>
      </div>
    );
  }

  const stats = [
    { title: 'Total Users', value: users.length, icon: FiUsers, color: 'from-blue-500 to-cyan-500', change: '+12%', bg: 'bg-blue-500/10' },
    { title: 'Total Orders', value: '156', icon: FiShoppingBag, color: 'from-purple-500 to-pink-500', change: '+8%', bg: 'bg-purple-500/10' },
    { title: 'Revenue', value: '$12,345', icon: FiDollarSign, color: 'from-green-500 to-emerald-500', change: '+23%', bg: 'bg-green-500/10' },
    { title: 'Growth Rate', value: '+23%', icon: FiTrendingUp, color: 'from-orange-500 to-red-500', change: '+5%', bg: 'bg-orange-500/10' },
  ];

  const recentActivities = [
    { id: 1, user: 'John Doe', action: 'placed an order', amount: '$156.00', time: '2 minutes ago', icon: FiPackage },
    { id: 2, user: 'Jane Smith', action: 'created an account', amount: null, time: '15 minutes ago', icon: FiUserCheck },
    { id: 3, user: 'Mike Johnson', action: 'added to wishlist', amount: null, time: '1 hour ago', icon: FiStar },
  ];

  const handleDeleteUser = (userId, userName) => {
    if (window.confirm(`Are you sure you want to delete user "${userName}"? This action cannot be undone.`)) {
      deleteUser(userId);
      setUsers(users.filter(u => u.id !== userId));
    }
  };

  const handleRoleChange = (userId, newRole) => {
    updateUserRole(userId, newRole);
    setUsers(users.map(u => u.id === userId ? { ...u, role: newRole } : u));
  };

  const handleLogout = () => {
    logout();
    onNavigate('home');
  };

  const getRoleBadgeColor = (role) => {
    if (role === 'admin') return 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30';
    return 'bg-blue-500/20 text-blue-400 border border-blue-500/30';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 flex">
      {/* Sidebar */}
      <motion.div
        initial={{ x: -280 }}
        animate={{ x: sidebarOpen ? 0 : -280 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="fixed left-0 top-0 h-full w-72 glass-effect z-50 shadow-2xl"
      >
        <div className="p-6 flex flex-col h-full">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-yellow-400 to-orange-500 flex items-center justify-center">
                <FiShield className="text-xl text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                Admin Panel
              </span>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-2 rounded-lg hover:bg-white/10 transition"
            >
              <FiX className="text-white" />
            </button>
          </div>

          {/* Admin Info */}
          <div className="glass-effect rounded-xl p-4 mb-6 border border-white/10">
            <div className="flex items-center gap-3">
              <img 
                src={user?.avatar || `https://ui-avatars.com/api/?name=${user?.name || 'Admin'}&background=ef4444&color=fff`} 
                className="w-12 h-12 rounded-full border-2 border-yellow-400"
                alt="Admin avatar"
              />
              <div className="flex-1">
                <p className="text-white font-semibold text-sm">{user?.name || 'Admin User'}</p>
                <p className="text-yellow-400 text-xs flex items-center gap-1">
                  <FiShield size={10} /> Administrator
                </p>
                <p className="text-gray-500 text-xs truncate">{user?.email}</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-2">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: FiBarChart2 },
              { id: 'users', label: 'Users Management', icon: FiUsers },
              { id: 'orders', label: 'Orders', icon: FiShoppingBag },
              { id: 'analytics', label: 'Analytics', icon: FiActivity },
              { id: 'settings', label: 'Settings', icon: FiSettings },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  activeTab === item.id 
                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg' 
                    : 'text-gray-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <item.icon size={18} />
                <span className="text-sm font-medium">{item.label}</span>
              </button>
            ))}
          </nav>

          {/* Logout Button */}
          <div className="pt-6 border-t border-white/10">
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-white/10 transition-all duration-200"
            >
              <FiLogOut size={18} />
              <span className="text-sm font-medium">Logout</span>
            </button>
          </div>
        </div>
      </motion.div>

      {/* Sidebar Toggle Button (Mobile) */}
      {!sidebarOpen && (
        <button
          onClick={() => setSidebarOpen(true)}
          className="fixed left-4 top-24 z-50 lg:hidden p-2 rounded-lg glass-effect shadow-lg"
        >
          <FiMenu className="text-white text-xl" />
        </button>
      )}

      {/* Main Content */}
      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'lg:ml-72' : 'ml-0'}`}>
        {/* Header */}
        <div className="glass-effect sticky top-0 z-40 px-6 py-4 border-b border-white/10 backdrop-blur-xl">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                {activeTab === 'dashboard' && 'Dashboard Overview'}
                {activeTab === 'users' && 'Users Management'}
                {activeTab === 'orders' && 'Order Management'}
                {activeTab === 'analytics' && 'Analytics & Reports'}
                {activeTab === 'settings' && 'System Settings'}
              </h1>
              <p className="text-gray-400 text-sm mt-1">
                {activeTab === 'dashboard' && 'Welcome back! Here\'s what\'s happening with your store today.'}
                {activeTab === 'users' && `Manage ${users.length} registered users`}
                {activeTab === 'orders' && 'Track and manage customer orders'}
                {activeTab === 'analytics' && 'View detailed analytics and insights'}
                {activeTab === 'settings' && 'Configure system preferences'}
              </p>
            </div>
            <button
              onClick={() => onNavigate('home')}
              className="p-2 rounded-xl glass-effect hover:bg-white/10 transition flex items-center gap-2"
            >
              <FiHome className="text-white" />
              <span className="hidden sm:inline text-white text-sm">Back to Store</span>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Dashboard Tab */}
          {activeTab === 'dashboard' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              {/* Stats Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className={`${stat.bg} backdrop-blur-xl rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-400 text-sm">{stat.title}</p>
                        <p className="text-3xl font-bold text-white mt-2">{stat.value}</p>
                        <p className="text-green-400 text-xs mt-2">{stat.change} from last month</p>
                      </div>
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                        <stat.icon className="text-2xl text-white" />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Recent Activity */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="glass-effect rounded-2xl p-6 border border-white/10">
                  <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                    <FiActivity className="text-blue-400" /> Recent Activity
                  </h2>
                  <div className="space-y-4">
                    {recentActivities.map((activity) => (
                      <div key={activity.id} className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                          <activity.icon className="text-white text-lg" />
                        </div>
                        <div className="flex-1">
                          <p className="text-white text-sm">
                            <span className="font-semibold">{activity.user}</span> {activity.action}
                          </p>
                          {activity.amount && (
                            <p className="text-green-400 text-xs">{activity.amount}</p>
                          )}
                          <p className="text-gray-500 text-xs">{activity.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="glass-effect rounded-2xl p-6 border border-white/10">
                  <h2 className="text-lg font-semibold text-white mb-4">Quick Actions</h2>
                  <div className="grid grid-cols-2 gap-3">
                    <button className="p-4 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:shadow-lg transition">
                      <FiUserCheck className="mx-auto mb-2" />
                      <span className="text-sm">Add User</span>
                    </button>
                    <button className="p-4 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:shadow-lg transition">
                      <FiPackage className="mx-auto mb-2" />
                      <span className="text-sm">New Order</span>
                    </button>
                    <button className="p-4 rounded-xl glass-effect text-white hover:bg-white/10 transition">
                      <FiShoppingBag className="mx-auto mb-2" />
                      <span className="text-sm">Manage Products</span>
                    </button>
                    <button className="p-4 rounded-xl glass-effect text-white hover:bg-white/10 transition">
                      <FiSettings className="mx-auto mb-2" />
                      <span className="text-sm">Settings</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Users Management Tab */}
          {activeTab === 'users' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-effect rounded-2xl p-6 border border-white/10"
            >
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="text-left py-3 text-gray-400 font-medium text-sm">User</th>
                      <th className="text-left py-3 text-gray-400 font-medium text-sm">Email</th>
                      <th className="text-left py-3 text-gray-400 font-medium text-sm">Role</th>
                      <th className="text-left py-3 text-gray-400 font-medium text-sm">Joined</th>
                      <th className="text-left py-3 text-gray-400 font-medium text-sm">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((u) => (
                      <tr key={u.id} className="border-b border-white/5 hover:bg-white/5 transition">
                        <td className="py-3">
                          <div className="flex items-center gap-3">
                            <img src={u.avatar} className="w-10 h-10 rounded-full border border-white/20" />
                            <span className="text-white font-medium">{u.name}</span>
                          </div>
                        </td>
                        <td className="py-3 text-gray-300 text-sm">{u.email}</td>
                        <td className="py-3">
                          <select
                            value={u.role || 'user'}
                            onChange={(e) => handleRoleChange(u.id, e.target.value)}
                            className={`px-3 py-1 rounded-lg text-sm font-medium focus:outline-none cursor-pointer ${getRoleBadgeColor(u.role || 'user')}`}
                            disabled={u.id === user?.id}
                          >
                            <option value="user" className="bg-gray-800">User</option>
                            <option value="admin" className="bg-gray-800">Admin</option>
                          </select>
                        </td>
                        <td className="py-3 text-gray-400 text-sm">
                          {new Date(u.createdAt).toLocaleDateString()}
                        </td>
                        <td className="py-3">
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleRoleChange(u.id, u.role === 'admin' ? 'user' : 'admin')}
                              className="p-2 rounded-lg hover:bg-white/10 transition"
                              title="Change Role"
                              disabled={u.id === user?.id}
                            >
                              <FiEdit2 className={`${u.id === user?.id ? 'text-gray-500' : 'text-blue-400'}`} size={16} />
                            </button>
                            <button
                              onClick={() => handleDeleteUser(u.id, u.name)}
                              className="p-2 rounded-lg hover:bg-white/10 transition"
                              title="Delete User"
                              disabled={u.id === user?.id}
                            >
                              <FiTrash2 className={`${u.id === user?.id ? 'text-gray-500' : 'text-red-400'}`} size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {/* Other Tabs */}
          {(activeTab === 'orders' || activeTab === 'analytics' || activeTab === 'settings') && (
            <div className="glass-effect rounded-2xl p-12 text-center border border-white/10">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center">
                <FiPackage className="text-4xl text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Coming Soon</h3>
              <p className="text-gray-400">This feature is under development</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};