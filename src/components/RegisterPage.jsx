import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiMail, FiLock, FiUser, FiArrowRight, FiEye, FiEyeOff,
  FiCheckCircle, FiAlertCircle, FiGithub, FiTwitter,
  FiFacebook, FiShield, FiHeart, FiZap,
  FiSmartphone, FiKey, FiShield as FiShieldIcon
} from 'react-icons/fi';
import { useAuth } from '../hooks/useAuth';
import toast from 'react-hot-toast';

export const RegisterPage = ({ onNavigate }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    agreeTerms: false,
    receiveNewsletter: true
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState({ score: 0, message: '', color: '' });
  const [emailValid, setEmailValid] = useState(null);
  const [touched, setTouched] = useState({});
  const [role, setRole] = useState('user'); // 'user' yoki 'admin'
  const [adminSecret, setAdminSecret] = useState('');
  const [showAdminSecret, setShowAdminSecret] = useState(false);
  
  const { register, registerAdmin } = useAuth();
  
  // Password strength checker
  useEffect(() => {
    const password = formData.password;
    let score = 0;
    let message = '';
    let color = '';
    
    if (password.length === 0) {
      setPasswordStrength({ score: 0, message: '', color: '' });
      return;
    }
    
    if (password.length >= 8) score++;
    if (password.match(/[a-z]/)) score++;
    if (password.match(/[A-Z]/)) score++;
    if (password.match(/[0-9]/)) score++;
    if (password.match(/[^a-zA-Z0-9]/)) score++;
    
    if (score <= 2) {
      message = 'Weak password';
      color = 'text-red-400';
    } else if (score <= 4) {
      message = 'Medium password';
      color = 'text-yellow-400';
    } else {
      message = 'Strong password';
      color = 'text-green-400';
    }
    
    setPasswordStrength({ score, message, color, width: (score / 5) * 100 });
  }, [formData.password]);
  
  // Email validation
  useEffect(() => {
    if (formData.email && touched.email) {
      const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email);
      setEmailValid(isValid);
    } else {
      setEmailValid(null);
    }
  }, [formData.email, touched.email]);
  
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };
  
  const handleBlur = (field) => {
    setTouched(prev => ({ ...prev, [field]: true }));
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.agreeTerms) {
      toast.error('Please agree to the Terms & Conditions');
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    if (passwordStrength.score < 3) {
      toast.error('Please use a stronger password');
      return;
    }
    if (!emailValid) {
      toast.error('Please enter a valid email address');
      return;
    }
    if (!formData.name.trim()) {
      toast.error('Please enter your full name');
      return;
    }
    
    setIsLoading(true);
    
    // Kichik delay UX uchun
    await new Promise(resolve => setTimeout(resolve, 500));
    
    let success = false;
    
    if (role === 'admin') {
      if (!adminSecret) {
        toast.error('Admin secret code is required!');
        setIsLoading(false);
        return;
      }
      success = registerAdmin(formData.email, formData.password, formData.name, adminSecret);
    } else {
      success = register(formData.email, formData.password, formData.name);
    }
    
    if (success) {
      // Muvaffaqiyatli registratsiya
      setTimeout(() => {
        onNavigate('home');
      }, 1000);
    }
    
    setIsLoading(false);
  };
  
  const handleSocialSignup = (provider) => {
    toast.loading(`Connecting to ${provider}...`);
    setTimeout(() => {
      toast.dismiss();
      toast.success(`Signed up with ${provider}! 🎉`);
      setTimeout(() => onNavigate('home'), 1000);
    }, 1500);
  };
  
  return (
    <div className="min-h-screen flex items-center justify-center pt-24 pb-20 px-4 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl opacity-20 animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl opacity-20 animate-float-slow"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-r from-pink-500/10 to-purple-500/10 rounded-full filter blur-3xl animate-pulse"></div>
      </div>
      
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-effect rounded-3xl p-8 max-w-md w-full relative z-10"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
            <FiHeart className="text-3xl text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white">Create Account</h1>
          <p className="text-gray-400 mt-2">Join GlobalShop and start shopping</p>
        </div>
        
        {/* Benefits Badge */}
        <div className="flex justify-center gap-3 mb-6 text-xs">
          <span className="flex items-center gap-1 text-green-400"><FiCheckCircle size={12} /> Free Shipping</span>
          <span className="flex items-center gap-1 text-blue-400"><FiShield size={12} /> Secure</span>
          <span className="flex items-center gap-1 text-purple-400"><FiZap size={12} /> Fast Delivery</span>
        </div>
        
        {/* Role Selection Tabs */}
        <div className="flex gap-4 mb-6 bg-white/5 rounded-xl p-1">
          <button
            type="button"
            onClick={() => {
              setRole('user');
              setAdminSecret('');
              setShowAdminSecret(false);
            }}
            className={`flex-1 py-2 rounded-lg transition flex items-center justify-center gap-2 ${
              role === 'user' 
                ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white' 
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <FiUser size={16} /> User
          </button>
          <button
            type="button"
            onClick={() => {
              setRole('admin');
              setShowAdminSecret(true);
            }}
            className={`flex-1 py-2 rounded-lg transition flex items-center justify-center gap-2 ${
              role === 'admin' 
                ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white' 
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <FiShieldIcon size={16} /> Admin
          </button>
        </div>
        
        {/* Registration Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Full Name */}
          <div>
            <label className="block text-gray-300 text-sm mb-2">Full Name *</label>
            <div className="relative group">
              <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-400 transition" />
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                onBlur={() => handleBlur('name')}
                className={`w-full pl-10 pr-4 py-3 rounded-xl glass-effect text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 border transition ${
                  touched.name && !formData.name ? 'border-red-500' : 'border-white/10'
                }`}
                placeholder="John Doe"
                required
              />
            </div>
            {touched.name && !formData.name && (
              <p className="text-red-400 text-xs mt-1">Name is required</p>
            )}
          </div>
          
          {/* Email */}
          <div>
            <label className="block text-gray-300 text-sm mb-2">Email Address *</label>
            <div className="relative group">
              <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-400 transition" />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                onBlur={() => handleBlur('email')}
                className={`w-full pl-10 pr-10 py-3 rounded-xl glass-effect text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 border transition ${
                  emailValid === false ? 'border-red-500' : 'border-white/10'
                }`}
                placeholder="john@example.com"
                required
              />
              {emailValid === true && (
                <FiCheckCircle className="absolute right-3 top-1/2 -translate-y-1/2 text-green-400" />
              )}
              {emailValid === false && (
                <FiAlertCircle className="absolute right-3 top-1/2 -translate-y-1/2 text-red-400" />
              )}
            </div>
            {emailValid === false && (
              <p className="text-red-400 text-xs mt-1">Please enter a valid email address</p>
            )}
          </div>
          
          {/* Phone (Optional) */}
          <div>
            <label className="block text-gray-300 text-sm mb-2">Phone Number (Optional)</label>
            <div className="relative">
              <FiSmartphone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full pl-10 pr-4 py-3 rounded-xl glass-effect text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 border border-white/10"
                placeholder="+1 234 567 8900"
              />
            </div>
          </div>
          
          {/* Password */}
          <div>
            <label className="block text-gray-300 text-sm mb-2">Password *</label>
            <div className="relative group">
              <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-400 transition" />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                onBlur={() => handleBlur('password')}
                className="w-full pl-10 pr-12 py-3 rounded-xl glass-effect text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 border border-white/10"
                placeholder="Create a strong password"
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
            
            {/* Password Strength Indicator */}
            {formData.password && (
              <div className="mt-2">
                <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${passwordStrength.width}%` }}
                    className={`h-full ${passwordStrength.color.replace('text-', 'bg-')}`}
                  />
                </div>
                <p className={`text-xs mt-1 ${passwordStrength.color}`}>
                  {passwordStrength.message}
                </p>
                <ul className="text-xs text-gray-500 mt-2 space-y-1">
                  <li className={`flex items-center gap-1 ${formData.password.length >= 8 ? 'text-green-400' : ''}`}>
                    {formData.password.length >= 8 ? <FiCheckCircle size={10} /> : <FiAlertCircle size={10} />}
                    At least 8 characters
                  </li>
                  <li className={`flex items-center gap-1 ${/[A-Z]/.test(formData.password) ? 'text-green-400' : ''}`}>
                    {/[A-Z]/.test(formData.password) ? <FiCheckCircle size={10} /> : <FiAlertCircle size={10} />}
                    Uppercase letter
                  </li>
                  <li className={`flex items-center gap-1 ${/[0-9]/.test(formData.password) ? 'text-green-400' : ''}`}>
                    {/[0-9]/.test(formData.password) ? <FiCheckCircle size={10} /> : <FiAlertCircle size={10} />}
                    Number
                  </li>
                  <li className={`flex items-center gap-1 ${/[^a-zA-Z0-9]/.test(formData.password) ? 'text-green-400' : ''}`}>
                    {/[^a-zA-Z0-9]/.test(formData.password) ? <FiCheckCircle size={10} /> : <FiAlertCircle size={10} />}
                    Special character
                  </li>
                </ul>
              </div>
            )}
          </div>
          
          {/* Confirm Password */}
          <div>
            <label className="block text-gray-300 text-sm mb-2">Confirm Password *</label>
            <div className="relative group">
              <FiKey className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-400 transition" />
              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="w-full pl-10 pr-12 py-3 rounded-xl glass-effect text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 border border-white/10"
                placeholder="Confirm your password"
                required
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition"
              >
                {showConfirmPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
              </button>
            </div>
            {formData.confirmPassword && formData.password !== formData.confirmPassword && (
              <p className="text-red-400 text-xs mt-1">Passwords do not match</p>
            )}
            {formData.confirmPassword && formData.password === formData.confirmPassword && formData.password && (
              <p className="text-green-400 text-xs mt-1 flex items-center gap-1">
                <FiCheckCircle size={12} /> Passwords match
              </p>
            )}
          </div>
          
          {/* Admin Secret Code Field */}
          <AnimatePresence>
            {showAdminSecret && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <label className="block text-gray-300 text-sm mb-2">
                  Admin Secret Code *
                  <span className="text-yellow-400 text-xs ml-2">(Required for Admin)</span>
                </label>
                <div className="relative">
                  <FiShieldIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="password"
                    value={adminSecret}
                    onChange={(e) => setAdminSecret(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-xl glass-effect text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 border border-white/10"
                    placeholder="Enter admin secret code"
                    required={role === 'admin'}
                  />
                </div>
                <p className="text-yellow-400 text-xs mt-1">
                  Demo admin code: <strong className="text-yellow-300">ADMIN123</strong>
                </p>
              </motion.div>
            )}
          </AnimatePresence>
          
          {/* Terms & Conditions */}
          <div className="flex items-start gap-3">
            <input
              type="checkbox"
              name="agreeTerms"
              checked={formData.agreeTerms}
              onChange={handleChange}
              className="w-4 h-4 rounded accent-blue-500 mt-0.5 cursor-pointer"
              required
            />
            <label className="text-gray-300 text-sm">
              I agree to the{' '}
              <button type="button" className="text-blue-400 hover:underline">
                Terms & Conditions
              </button>{' '}
              and{' '}
              <button type="button" className="text-blue-400 hover:underline">
                Privacy Policy
              </button>
            </label>
          </div>
          
          {/* Newsletter */}
          <div className="flex items-start gap-3">
            <input
              type="checkbox"
              name="receiveNewsletter"
              checked={formData.receiveNewsletter}
              onChange={handleChange}
              className="w-4 h-4 rounded accent-blue-500 mt-0.5 cursor-pointer"
            />
            <label className="text-gray-300 text-sm">
              Receive exclusive offers and updates via email
            </label>
          </div>
          
          {/* Submit Button */}
          <motion.button
            type="submit"
            disabled={isLoading}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold flex items-center justify-center gap-2 transition hover:shadow-lg disabled:opacity-50 mt-6"
          >
            {isLoading ? (
              <>
                <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                Creating account...
              </>
            ) : (
              <>Create Account <FiArrowRight /></>
            )}
          </motion.button>
        </form>
        
        {/* Divider */}
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-white/10"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 glass-effect text-gray-400">Or sign up with</span>
          </div>
        </div>
        
        {/* Social Signup */}
        <div className="grid grid-cols-4 gap-3 mb-6">
          <button
            type="button"
            onClick={() => handleSocialSignup('Google')}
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
            type="button"
            onClick={() => handleSocialSignup('Facebook')}
            className="p-3 rounded-xl glass-effect hover:bg-white/10 transition group"
          >
            <FiFacebook className="w-5 h-5 mx-auto text-gray-400 group-hover:text-blue-500" />
          </button>
          <button
            type="button"
            onClick={() => handleSocialSignup('Twitter')}
            className="p-3 rounded-xl glass-effect hover:bg-white/10 transition group"
          >
            <FiTwitter className="w-5 h-5 mx-auto text-gray-400 group-hover:text-sky-400" />
          </button>
          <button
            type="button"
            onClick={() => handleSocialSignup('GitHub')}
            className="p-3 rounded-xl glass-effect hover:bg-white/10 transition group"
          >
            <FiGithub className="w-5 h-5 mx-auto text-gray-400 group-hover:text-white" />
          </button>
        </div>
        
        {/* Login Link */}
        <div className="text-center">
          <p className="text-gray-400">
            Already have an account?{' '}
            <button onClick={() => onNavigate('login')} className="text-blue-400 hover:underline font-semibold">
              Sign in
            </button>
          </p>
        </div>
        
        {/* Trust Badge */}
        <div className="mt-6 pt-4 border-t border-white/10 flex justify-center gap-4 text-xs text-gray-500">
          <span className="flex items-center gap-1"><FiCheckCircle className="text-green-400" /> Secure Registration</span>
          <span className="flex items-center gap-1"><FiShield className="text-blue-400" /> Data Protected</span>
        </div>
      </motion.div>
    </div>
  );
};