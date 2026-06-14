// src/components/LoginPage.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiMail, FiLock, FiArrowRight, FiEye, FiEyeOff, 
  FiCheckCircle, FiAlertCircle, FiGithub, FiTwitter,
  FiFacebook, FiSmartphone, FiKey, FiShield
} from 'react-icons/fi';
import { useAuth } from '../hooks/useAuth';
import toast from 'react-hot-toast';

export const LoginPage = ({ onNavigate }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const { login, forgotPassword } = useAuth(); // loginWithGoogle ni olib tashladik (hook'da yo'q)

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const success = login(email, password);
    
    if (success) {
      if (rememberMe) {
        localStorage.setItem('rememberedEmail', email);
      } else {
        localStorage.removeItem('rememberedEmail');
      }
      
      // ADMIN TEKSHIRISH - MUHIM QISM!
      const currentUser = JSON.parse(localStorage.getItem('user'));
      console.log('Logged in user:', currentUser); // Debug uchun
      
      if (currentUser?.role === 'admin') {
        toast.success('Welcome Admin! 👑 Redirecting to dashboard...');
        setTimeout(() => {
          onNavigate('admin'); // Admin dashboardga o'tish
        }, 500);
      } else {
        toast.success('Login successful! 🎉');
        setTimeout(() => {
          onNavigate('home'); // Home pagega o'tish
        }, 500);
      }
    }
    setIsLoading(false);
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    if (forgotPassword && forgotPassword(resetEmail)) {
      setShowForgotPassword(false);
      setResetEmail('');
    } else {
      toast.error('Password reset feature coming soon!');
    }
  };

  const handleSocialLogin = (provider) => {
    toast.error(`${provider} login coming soon! Use demo accounts.`);
  };

  const demoAccounts = [
    { email: 'admin@globalshop.com', password: 'admin123', role: 'Admin', color: 'from-red-500 to-pink-500' },
    { email: 'user@globalshop.com', password: 'user123', role: 'User', color: 'from-blue-500 to-cyan-500' },
  ];

  const fillDemoAccount = (demoEmail, demoPassword) => {
    setEmail(demoEmail);
    setPassword(demoPassword);
    toast.success(`Demo ${demoEmail === 'admin@globalshop.com' ? 'Admin' : 'User'} account loaded! Click Login`);
  };

  return (
    <div className="min-h-screen flex items-center justify-center pt-24 pb-20 px-4 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl opacity-20 animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl opacity-20 animate-float-slow"></div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-effect rounded-3xl p-8 max-w-md w-full relative z-10"
      >
        <div className="text-center mb-8">
          <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
            <FiShield className="text-3xl text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white">Welcome Back</h1>
          <p className="text-gray-400 mt-2">Login to your account</p>
        </div>

        <div className="mb-6">
          <p className="text-gray-400 text-sm text-center mb-3">Quick demo access:</p>
          <div className="flex gap-3">
            {demoAccounts.map((demo, idx) => (
              <button
                key={idx}
                onClick={() => fillDemoAccount(demo.email, demo.password)}
                className={`flex-1 py-2 rounded-xl bg-gradient-to-r ${demo.color} text-white text-sm font-semibold transition hover:scale-105`}
              >
                {demo.role}
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-gray-300 text-sm mb-2">Email Address</label>
            <div className="relative group">
              <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-400 transition" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl glass-effect text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 border border-white/10 transition"
                placeholder="Enter your email"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-300 text-sm mb-2">Password</label>
            <div className="relative group">
              <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-400 transition" />
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-12 py-3 rounded-xl glass-effect text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 border border-white/10 transition"
                placeholder="Enter your password"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition"
              >
                {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded accent-blue-500"
              />
              <span className="text-gray-400 text-sm">Remember me</span>
            </label>
            <button
              type="button"
              onClick={() => setShowForgotPassword(true)}
              className="text-blue-400 text-sm hover:underline"
            >
              Forgot password?
            </button>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold flex items-center justify-center gap-2 transition hover:shadow-lg disabled:opacity-50"
          >
            {isLoading ? (
              <>
                <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                Logging in...
              </>
            ) : (
              <>Login <FiArrowRight /></>
            )}
          </button>
        </form>

        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-white/10"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 glass-effect text-gray-400">Or continue with</span>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-3 mb-6">
          <button
            onClick={() => handleSocialLogin('Google')}
            className="p-3 rounded-xl glass-effect hover:bg-white/10 transition group"
          >
            <svg className="w-5 h-5 mx-auto text-gray-400 group-hover:text-white" viewBox="0 0 24 24">
              <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
          </button>
          <button
            onClick={() => handleSocialLogin('Facebook')}
            className="p-3 rounded-xl glass-effect hover:bg-white/10 transition group"
          >
            <FiFacebook className="w-5 h-5 mx-auto text-gray-400 group-hover:text-blue-500" />
          </button>
          <button
            onClick={() => handleSocialLogin('Twitter')}
            className="p-3 rounded-xl glass-effect hover:bg-white/10 transition group"
          >
            <FiTwitter className="w-5 h-5 mx-auto text-gray-400 group-hover:text-sky-400" />
          </button>
          <button
            onClick={() => handleSocialLogin('Apple')}
            className="p-3 rounded-xl glass-effect hover:bg-white/10 transition group"
          >
            <FiSmartphone className="w-5 h-5 mx-auto text-gray-400 group-hover:text-white" />
          </button>
        </div>

        <div className="text-center">
          <p className="text-gray-400">
            Don't have an account?{' '}
            <button onClick={() => onNavigate('register')} className="text-blue-400 hover:underline font-semibold">
              Create account
            </button>
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-white/10 flex justify-center gap-4 text-xs text-gray-500">
          <span className="flex items-center gap-1"><FiCheckCircle className="text-green-400" /> Secure</span>
          <span className="flex items-center gap-1"><FiShield className="text-blue-400" /> Encrypted</span>
          <span className="flex items-center gap-1">🔒 256-bit SSL</span>
        </div>
      </motion.div>

      <AnimatePresence>
        {showForgotPassword && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowForgotPassword(false)}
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
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
                  <FiKey className="text-2xl text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white">Reset Password</h3>
                <p className="text-gray-400 text-sm mt-2">Enter your email to receive a reset link</p>
              </div>
              
              <form onSubmit={handleForgotPassword}>
                <input
                  type="email"
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  placeholder="Your email address"
                  className="w-full px-4 py-3 rounded-xl glass-effect text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 border border-white/10 mb-4"
                  required
                />
                <button
                  type="submit"
                  className="w-full py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold"
                >
                  Send Reset Link
                </button>
                <button
                  type="button"
                  onClick={() => setShowForgotPassword(false)}
                  className="w-full mt-3 py-3 rounded-full glass-effect text-gray-400 hover:text-white transition"
                >
                  Cancel
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};