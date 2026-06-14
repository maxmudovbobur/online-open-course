import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiArrowLeft, FiCreditCard, FiMail, FiMapPin, FiPhone, 
  FiUser, FiLock, FiCheckCircle, FiTruck, FiShield, 
  FiClock, FiPackage, FiDollarSign, FiSmartphone, FiGlobe,
  FiCalendar, FiHome, FiAlertCircle, FiArrowRight
} from 'react-icons/fi';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';
import toast from 'react-hot-toast';

export const CheckoutPage = ({ onNavigate }) => {
  const { cart, totalPrice, clearCart, cartSummary } = useCart();
  const { user, updateProfile } = useAuth();
  
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderNumber, setOrderNumber] = useState(null);
  
  // Form states
  const [formData, setFormData] = useState({
    fullName: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || '',
    apartment: '',
    city: user?.city || '',
    state: '',
    zipCode: user?.zipCode || '',
    country: 'US',
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
    saveInfo: true,
    newsletter: false
  });
  
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  
  const shipping = totalPrice > 99 ? 0 : 5.99;
  const tax = totalPrice * 0.1;
  const finalTotal = totalPrice + shipping + tax;
  
  // Payment methods
  const [paymentMethod, setPaymentMethod] = useState('card');
  
  // Validation
  const validateStep1 = () => {
    const newErrors = {};
    if (!formData.fullName) newErrors.fullName = 'Full name is required';
    if (!formData.email) newErrors.email = 'Email is required';
    if (!formData.email.includes('@')) newErrors.email = 'Invalid email';
    if (!formData.phone) newErrors.phone = 'Phone is required';
    if (!formData.address) newErrors.address = 'Address is required';
    if (!formData.city) newErrors.city = 'City is required';
    if (!formData.state) newErrors.state = 'State is required';
    if (!formData.zipCode) newErrors.zipCode = 'ZIP code is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const validatePayment = () => {
    if (paymentMethod === 'card') {
      const newErrors = {};
      if (!formData.cardNumber) newErrors.cardNumber = 'Card number required';
      if (formData.cardNumber.replace(/\s/g, '').length < 16) newErrors.cardNumber = 'Invalid card number';
      if (!formData.cardName) newErrors.cardName = 'Name on card required';
      if (!formData.expiryDate) newErrors.expiryDate = 'Expiry date required';
      if (!formData.cvv) newErrors.cvv = 'CVV required';
      if (formData.cvv.length < 3) newErrors.cvv = 'Invalid CVV';
      
      setErrors(newErrors);
      return Object.keys(newErrors).length === 0;
    }
    return true;
  };
  
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };
  
  const handleBlur = (field) => {
    setTouched(prev => ({ ...prev, [field]: true }));
  };
  
  const handleNext = () => {
    if (step === 1 && validateStep1()) {
      setStep(2);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (step === 2 && validatePayment()) {
      setStep(3);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };
  
  const handleBack = () => {
    setStep(step - 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  
  // Save order to localStorage
  const saveOrderToLocalStorage = (orderData) => {
    try {
      const existingOrders = JSON.parse(localStorage.getItem('orders') || '[]');
      const updatedOrders = [...existingOrders, orderData];
      localStorage.setItem('orders', JSON.stringify(updatedOrders));
      console.log('✅ Order saved successfully:', orderData);
      return true;
    } catch (error) {
      console.error('Error saving order:', error);
      return false;
    }
  };
  
  // Update user statistics
  const updateUserStats = (orderTotal) => {
    if (!user) return;
    
    const updatedUser = {
      ...user,
      ordersCount: (user.ordersCount || 0) + 1,
      totalSpent: (user.totalSpent || 0) + orderTotal,
      lastOrderDate: new Date().toISOString()
    };
    
    localStorage.setItem('user', JSON.stringify(updatedUser));
    
    if (updateProfile) {
      updateProfile(updatedUser);
    }
  };
  
  // Format card number
  const formatCardNumber = (value) => {
    const v = value.replace(/\s/g, '').replace(/\D/g, '').slice(0, 16);
    return v.replace(/(\d{4})/g, '$1 ').trim();
  };
  
  // Format expiry date
  const formatExpiry = (value) => {
    const v = value.replace(/\D/g, '').slice(0, 4);
    if (v.length >= 2) return `${v.slice(0, 2)}/${v.slice(2)}`;
    return v;
  };
  
  // Place order
  const placeOrder = () => {
    setLoading(true);
    
    setTimeout(() => {
      const newOrderNumber = 'ORD-' + Math.random().toString(36).substring(2, 10).toUpperCase();
      setOrderNumber(newOrderNumber);
      
      // Create order object
      const newOrder = {
        id: newOrderNumber,
        userId: user?.id || null,
        date: new Date().toISOString(),
        status: 'pending',
        items: cart.map(item => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          image: item.image || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100'
        })),
        subtotal: totalPrice,
        shipping: shipping,
        tax: tax,
        total: finalTotal,
        shippingAddress: {
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          address: formData.address,
          apartment: formData.apartment,
          city: formData.city,
          state: formData.state,
          zipCode: formData.zipCode,
          country: formData.country
        },
        paymentMethod: paymentMethod,
        paymentDetails: paymentMethod === 'card' ? {
          cardLast4: formData.cardNumber.slice(-4),
          cardName: formData.cardName
        } : null,
        createdAt: new Date().toISOString()
      };
      
      // Save to localStorage
      const saved = saveOrderToLocalStorage(newOrder);
      
      if (saved) {
        // Update user stats
        updateUserStats(finalTotal);
        
        // Clear cart
        clearCart();
        
        setOrderComplete(true);
        toast.success(`Order ${newOrderNumber} placed successfully! 🎉`);
      } else {
        toast.error('Failed to place order. Please try again.');
      }
      
      setLoading(false);
    }, 2000);
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (step === 3) {
      placeOrder();
    }
  };
  
  // If cart is empty
  if (cart.length === 0 && !orderComplete) {
    return (
      <div className="pt-32 pb-20 min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-md"
        >
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 flex items-center justify-center">
            <FiPackage className="text-4xl text-blue-400" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-3">No items to checkout</h2>
          <p className="text-gray-400 mb-6">Your cart is empty. Add some products to proceed.</p>
          <button 
            onClick={() => onNavigate('shop')} 
            className="px-8 py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold hover:shadow-lg transition"
          >
            Start Shopping
          </button>
        </motion.div>
      </div>
    );
  }
  
  // Order complete view
  if (orderComplete) {
    return (
      <div className="pt-24 pb-20 min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', delay: 0.2 }}
            className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-r from-green-500/20 to-emerald-500/20 flex items-center justify-center"
          >
            <FiCheckCircle className="text-5xl text-green-400" />
          </motion.div>
          <h2 className="text-3xl font-bold text-white mb-3">Order Confirmed!</h2>
          <p className="text-gray-300 mb-2">Thank you for your purchase</p>
          <p className="text-blue-400 text-sm mb-6">Order #{orderNumber}</p>
          <div className="glass-effect rounded-2xl p-4 mb-6">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-400">Total paid:</span>
              <span className="text-white font-bold">${finalTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-400">Payment method:</span>
              <span className="text-white capitalize">{paymentMethod}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Shipping to:</span>
              <span className="text-white">{formData.address}, {formData.city}</span>
            </div>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={() => onNavigate('shop')} 
              className="flex-1 py-3 rounded-full glass-effect text-white hover:bg-white/10 transition"
            >
              Continue Shopping
            </button>
            <button 
              onClick={() => onNavigate('orders')} 
              className="flex-1 py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold hover:shadow-lg transition"
            >
              View Orders
            </button>
          </div>
        </motion.div>
      </div>
    );
  }
  
  return (
    <div className="pt-24 pb-20 min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
      <div className="container mx-auto px-4">
        {/* Progress Steps */}
        <div className="mb-8 max-w-2xl mx-auto">
          <div className="flex items-center justify-between">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex-1 relative">
                <div className={`flex items-center justify-center ${s > 1 ? 'ml-0' : ''}`}>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                    step >= s ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white' : 'glass-effect text-gray-500'
                  }`}>
                    {step > s ? <FiCheckCircle /> : s}
                  </div>
                  <div className={`absolute -bottom-6 text-xs whitespace-nowrap ${
                    step >= s ? 'text-blue-400' : 'text-gray-500'
                  }`}>
                    {s === 1 ? 'Shipping' : s === 2 ? 'Payment' : 'Review'}
                  </div>
                </div>
                {s < 3 && (
                  <div className={`absolute top-1/2 left-1/2 w-full h-0.5 -translate-y-1/2 ${
                    step > s ? 'bg-gradient-to-r from-blue-500 to-purple-600' : 'bg-white/10'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-effect rounded-3xl p-6 md:p-8"
            >
              <form onSubmit={handleSubmit}>
                {/* Step 1: Shipping Information */}
                {step === 1 && (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                  >
                    <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                      <FiMapPin className="text-blue-400" /> Shipping Information
                    </h2>
                    
                    <div className="space-y-5">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-gray-300 text-sm mb-2">Full Name *</label>
                          <div className="relative">
                            <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input
                              type="text"
                              name="fullName"
                              value={formData.fullName}
                              onChange={handleChange}
                              onBlur={() => handleBlur('fullName')}
                              className={`w-full pl-10 pr-4 py-3 rounded-xl glass-effect text-white focus:outline-none focus:border-blue-500 border ${
                                errors.fullName && touched.fullName ? 'border-red-500' : 'border-white/10'
                              }`}
                              placeholder="John Doe"
                            />
                          </div>
                          {errors.fullName && touched.fullName && (
                            <p className="text-red-400 text-xs mt-1">{errors.fullName}</p>
                          )}
                        </div>
                        
                        <div>
                          <label className="block text-gray-300 text-sm mb-2">Email *</label>
                          <div className="relative">
                            <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input
                              type="email"
                              name="email"
                              value={formData.email}
                              onChange={handleChange}
                              onBlur={() => handleBlur('email')}
                              className={`w-full pl-10 pr-4 py-3 rounded-xl glass-effect text-white focus:outline-none focus:border-blue-500 border ${
                                errors.email && touched.email ? 'border-red-500' : 'border-white/10'
                              }`}
                              placeholder="john@example.com"
                            />
                          </div>
                          {errors.email && touched.email && (
                            <p className="text-red-400 text-xs mt-1">{errors.email}</p>
                          )}
                        </div>
                      </div>
                      
                      <div>
                        <label className="block text-gray-300 text-sm mb-2">Phone Number *</label>
                        <div className="relative">
                          <FiPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            onBlur={() => handleBlur('phone')}
                            className={`w-full pl-10 pr-4 py-3 rounded-xl glass-effect text-white focus:outline-none focus:border-blue-500 border ${
                              errors.phone && touched.phone ? 'border-red-500' : 'border-white/10'
                            }`}
                            placeholder="+1 234 567 8900"
                          />
                        </div>
                        {errors.phone && touched.phone && (
                          <p className="text-red-400 text-xs mt-1">{errors.phone}</p>
                        )}
                      </div>
                      
                      <div>
                        <label className="block text-gray-300 text-sm mb-2">Street Address *</label>
                        <div className="relative">
                          <FiHome className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                          <input
                            type="text"
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            onBlur={() => handleBlur('address')}
                            className={`w-full pl-10 pr-4 py-3 rounded-xl glass-effect text-white focus:outline-none focus:border-blue-500 border ${
                              errors.address && touched.address ? 'border-red-500' : 'border-white/10'
                            }`}
                            placeholder="123 Main St"
                          />
                        </div>
                        {errors.address && touched.address && (
                          <p className="text-red-400 text-xs mt-1">{errors.address}</p>
                        )}
                      </div>
                      
                      <div>
                        <label className="block text-gray-300 text-sm mb-2">Apartment/Suite (Optional)</label>
                        <input
                          type="text"
                          name="apartment"
                          value={formData.apartment}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl glass-effect text-white focus:outline-none focus:border-blue-500 border border-white/10"
                          placeholder="Apt 4B"
                        />
                      </div>
                      
                      <div className="grid md:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-gray-300 text-sm mb-2">City *</label>
                          <input
                            type="text"
                            name="city"
                            value={formData.city}
                            onChange={handleChange}
                            onBlur={() => handleBlur('city')}
                            className={`w-full px-4 py-3 rounded-xl glass-effect text-white focus:outline-none focus:border-blue-500 border ${
                              errors.city && touched.city ? 'border-red-500' : 'border-white/10'
                            }`}
                            placeholder="New York"
                          />
                          {errors.city && touched.city && (
                            <p className="text-red-400 text-xs mt-1">{errors.city}</p>
                          )}
                        </div>
                        
                        <div>
                          <label className="block text-gray-300 text-sm mb-2">State *</label>
                          <input
                            type="text"
                            name="state"
                            value={formData.state}
                            onChange={handleChange}
                            onBlur={() => handleBlur('state')}
                            className={`w-full px-4 py-3 rounded-xl glass-effect text-white focus:outline-none focus:border-blue-500 border ${
                              errors.state && touched.state ? 'border-red-500' : 'border-white/10'
                            }`}
                            placeholder="NY"
                          />
                          {errors.state && touched.state && (
                            <p className="text-red-400 text-xs mt-1">{errors.state}</p>
                          )}
                        </div>
                        
                        <div>
                          <label className="block text-gray-300 text-sm mb-2">ZIP Code *</label>
                          <input
                            type="text"
                            name="zipCode"
                            value={formData.zipCode}
                            onChange={handleChange}
                            onBlur={() => handleBlur('zipCode')}
                            className={`w-full px-4 py-3 rounded-xl glass-effect text-white focus:outline-none focus:border-blue-500 border ${
                              errors.zipCode && touched.zipCode ? 'border-red-500' : 'border-white/10'
                            }`}
                            placeholder="10001"
                          />
                          {errors.zipCode && touched.zipCode && (
                            <p className="text-red-400 text-xs mt-1">{errors.zipCode}</p>
                          )}
                        </div>
                      </div>
                      
                      <div>
                        <label className="block text-gray-300 text-sm mb-2">Country *</label>
                        <select
                          name="country"
                          value={formData.country}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl glass-effect text-white focus:outline-none focus:border-blue-500 border border-white/10"
                        >
                          <option value="US">United States</option>
                          <option value="UK">United Kingdom</option>
                          <option value="CA">Canada</option>
                          <option value="AU">Australia</option>
                          <option value="DE">Germany</option>
                          <option value="FR">France</option>
                          <option value="JP">Japan</option>
                        </select>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          name="saveInfo"
                          checked={formData.saveInfo}
                          onChange={handleChange}
                          className="w-4 h-4 rounded accent-blue-500"
                        />
                        <label className="text-gray-300 text-sm">Save this information for next time</label>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          name="newsletter"
                          checked={formData.newsletter}
                          onChange={handleChange}
                          className="w-4 h-4 rounded accent-blue-500"
                        />
                        <label className="text-gray-300 text-sm">Subscribe to newsletter for exclusive offers</label>
                      </div>
                    </div>
                  </motion.div>
                )}
                
                {/* Step 2: Payment Method */}
                {step === 2 && (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                  >
                    <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                      <FiCreditCard className="text-blue-400" /> Payment Method
                    </h2>
                    
                    <div className="grid grid-cols-3 gap-3 mb-6">
                      {[
                        { id: 'card', name: 'Credit Card', icon: <FiCreditCard /> },
                        { id: 'paypal', name: 'PayPal', icon: <FiDollarSign /> },
                        { id: 'apple', name: 'Apple Pay', icon: <FiSmartphone /> }
                      ].map(method => (
                        <button
                          key={method.id}
                          type="button"
                          onClick={() => setPaymentMethod(method.id)}
                          className={`p-3 rounded-xl border-2 transition-all ${
                            paymentMethod === method.id
                              ? 'border-blue-500 bg-blue-500/20 text-blue-400'
                              : 'border-white/10 glass-effect text-gray-400'
                          }`}
                        >
                          <div className="flex flex-col items-center gap-1">
                            {method.icon}
                            <span className="text-xs">{method.name}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                    
                    {paymentMethod === 'card' && (
                      <div className="space-y-5">
                        <div>
                          <label className="block text-gray-300 text-sm mb-2">Card Number *</label>
                          <div className="relative">
                            <FiCreditCard className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input
                              type="text"
                              name="cardNumber"
                              value={formData.cardNumber}
                              onChange={(e) => {
                                const formatted = formatCardNumber(e.target.value);
                                setFormData(prev => ({ ...prev, cardNumber: formatted }));
                              }}
                              onBlur={() => handleBlur('cardNumber')}
                              className={`w-full pl-10 pr-4 py-3 rounded-xl glass-effect text-white focus:outline-none focus:border-blue-500 border ${
                                errors.cardNumber && touched.cardNumber ? 'border-red-500' : 'border-white/10'
                              }`}
                              placeholder="1234 5678 9012 3456"
                              maxLength="19"
                            />
                          </div>
                          {errors.cardNumber && touched.cardNumber && (
                            <p className="text-red-400 text-xs mt-1">{errors.cardNumber}</p>
                          )}
                        </div>
                        
                        <div>
                          <label className="block text-gray-300 text-sm mb-2">Name on Card *</label>
                          <input
                            type="text"
                            name="cardName"
                            value={formData.cardName}
                            onChange={handleChange}
                            onBlur={() => handleBlur('cardName')}
                            className={`w-full px-4 py-3 rounded-xl glass-effect text-white focus:outline-none focus:border-blue-500 border ${
                              errors.cardName && touched.cardName ? 'border-red-500' : 'border-white/10'
                            }`}
                            placeholder="John Doe"
                          />
                          {errors.cardName && touched.cardName && (
                            <p className="text-red-400 text-xs mt-1">{errors.cardName}</p>
                          )}
                        </div>
                        
                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-gray-300 text-sm mb-2">Expiry Date *</label>
                            <input
                              type="text"
                              name="expiryDate"
                              value={formData.expiryDate}
                              onChange={(e) => {
                                const formatted = formatExpiry(e.target.value);
                                setFormData(prev => ({ ...prev, expiryDate: formatted }));
                              }}
                              onBlur={() => handleBlur('expiryDate')}
                              className={`w-full px-4 py-3 rounded-xl glass-effect text-white focus:outline-none focus:border-blue-500 border ${
                                errors.expiryDate && touched.expiryDate ? 'border-red-500' : 'border-white/10'
                              }`}
                              placeholder="MM/YY"
                              maxLength="5"
                            />
                            {errors.expiryDate && touched.expiryDate && (
                              <p className="text-red-400 text-xs mt-1">{errors.expiryDate}</p>
                            )}
                          </div>
                          
                          <div>
                            <label className="block text-gray-300 text-sm mb-2">CVV *</label>
                            <div className="relative">
                              <input
                                type="password"
                                name="cvv"
                                value={formData.cvv}
                                onChange={handleChange}
                                onBlur={() => handleBlur('cvv')}
                                className={`w-full px-4 py-3 rounded-xl glass-effect text-white focus:outline-none focus:border-blue-500 border ${
                                  errors.cvv && touched.cvv ? 'border-red-500' : 'border-white/10'
                                }`}
                                placeholder="123"
                                maxLength="4"
                              />
                              <FiLock className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                            </div>
                            {errors.cvv && touched.cvv && (
                              <p className="text-red-400 text-xs mt-1">{errors.cvv}</p>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                    
                    {paymentMethod === 'paypal' && (
                      <div className="text-center py-8">
                        <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-blue-500/20 flex items-center justify-center">
                          <FiDollarSign className="text-4xl text-blue-400" />
                        </div>
                        <p className="text-gray-300 mb-4">You will be redirected to PayPal to complete payment</p>
                        <div className="flex items-center justify-center gap-2 text-green-400 text-sm">
                          <FiCheckCircle /> Secure PayPal Checkout
                        </div>
                      </div>
                    )}
                    
                    {paymentMethod === 'apple' && (
                      <div className="text-center py-8">
                        <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gray-800 flex items-center justify-center">
                          <FiSmartphone className="text-4xl text-white" />
                        </div>
                        <p className="text-gray-300 mb-4">Pay with Apple Pay using Face ID or Touch ID</p>
                        <div className="flex items-center justify-center gap-2 text-green-400 text-sm">
                          <FiCheckCircle /> Biometric Authentication
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}
                
                {/* Step 3: Review Order */}
                {step === 3 && (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                  >
                    <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                      <FiCheckCircle className="text-blue-400" /> Review Your Order
                    </h2>
                    
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-white font-semibold mb-3">Order Items ({cart.length})</h3>
                        <div className="space-y-2 max-h-64 overflow-y-auto">
                          {cart.map(item => (
                            <div key={item.id} className="flex justify-between text-sm py-2 border-b border-white/5">
                              <span className="text-gray-300">{item.name} x{item.quantity}</span>
                              <span className="text-white">${(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      <div className="border-t border-white/10 pt-4">
                        <h3 className="text-white font-semibold mb-2">Shipping Address</h3>
                        <p className="text-gray-300 text-sm">
                          {formData.fullName}<br />
                          {formData.address} {formData.apartment}<br />
                          {formData.city}, {formData.state} {formData.zipCode}<br />
                          {formData.country}<br />
                          {formData.phone}
                        </p>
                      </div>
                      
                      <div className="border-t border-white/10 pt-4">
                        <h3 className="text-white font-semibold mb-2">Payment Method</h3>
                        <p className="text-gray-300 text-sm capitalize">
                          {paymentMethod === 'card' ? `Credit Card ending in ${formData.cardNumber.slice(-4)}` : paymentMethod}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
                
                {/* Navigation Buttons */}
                <div className="flex gap-4 mt-8 pt-6 border-t border-white/10">
                  {step > 1 && (
                    <button
                      type="button"
                      onClick={handleBack}
                      className="px-6 py-3 rounded-full glass-effect text-white font-medium hover:bg-white/10 transition"
                    >
                      Back
                    </button>
                  )}
                  
                  {step < 3 ? (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="flex-1 py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold hover:shadow-lg transition"
                    >
                      Continue
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={loading}
                      className="flex-1 py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold flex items-center justify-center gap-2 disabled:opacity-50 hover:shadow-lg transition"
                    >
                      {loading ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                          Processing...
                        </>
                      ) : (
                        <>Place Order - ${finalTotal.toFixed(2)}</>
                      )}
                    </button>
                  )}
                </div>
              </form>
            </motion.div>
          </div>
          
          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <div className="glass-effect rounded-3xl p-6">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <FiPackage className="text-blue-400" /> Order Summary
                </h3>
                
                <div className="space-y-3 mb-4">
                  <div className="flex justify-between text-gray-300 text-sm">
                    <span>Subtotal ({cart.length} items)</span>
                    <span>${totalPrice.toFixed(2)}</span>
                  </div>
                  
                  <div className="flex justify-between text-gray-300 text-sm">
                    <span className="flex items-center gap-1"><FiTruck /> Shipping</span>
                    <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
                  </div>
                  
                  <div className="flex justify-between text-gray-300 text-sm">
                    <span className="flex items-center gap-1"><FiShield /> Tax (10%)</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  
                  <div className="pt-3 border-t border-white/10">
                    <div className="flex justify-between text-white font-bold text-lg">
                      <span>Total</span>
                      <span>${finalTotal.toFixed(2)}</span>
                    </div>
                    {totalPrice > 99 && (
                      <p className="text-green-400 text-xs mt-1 flex items-center gap-1">
                        <FiCheckCircle size={12} /> Free shipping applied!
                      </p>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center gap-2 text-xs text-gray-500 bg-white/5 rounded-lg p-3 mb-4">
                  <FiClock size={14} />
                  <span>Estimated delivery: 3-5 business days</span>
                </div>
                
                <div className="grid grid-cols-3 gap-2 text-center text-[11px] text-gray-500">
                  <div className="flex flex-col items-center gap-1">
                    <FiShield size={14} />
                    <span>Secure</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <FiLock size={14} />
                    <span>Encrypted</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <FiGlobe size={14} />
                    <span>Global</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};