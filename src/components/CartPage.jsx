import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiArrowLeft, FiTrash2, FiPlus, FiMinus, FiShoppingBag, 
  FiTag, FiTruck, FiShield, FiClock, FiGift, FiCreditCard,
  FiMapPin, FiBox, FiRefreshCw, FiHeart, FiShare2, FiPrinter,
  FiSave, FiAlertCircle, FiCheckCircle, FiXCircle, FiInfo,
  FiDownload, FiMail, FiSmartphone, FiDollarSign, FiPercent
} from 'react-icons/fi';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';
import toast from 'react-hot-toast';

export const CartPage = ({ onNavigate }) => {
  const { 
    cart, totalItems, totalPrice, subtotal, discount, shipping, tax,
    updateQuantity, removeFromCart, clearCart, applyCoupon, removeCoupon,
    updateShipping, cartSummary, shippingRates, couponsList
  } = useCart();
  const { user } = useAuth();
  
  const [couponCode, setCouponCode] = useState('');
  const [selectedShipping, setSelectedShipping] = useState('standard');
  const [savedItems, setSavedItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showGiftModal, setShowGiftModal] = useState(false);
  const [giftMessage, setGiftMessage] = useState('');
  const [estimatedDelivery, setEstimatedDelivery] = useState(null);
  
  // Recommended products (based on cart items)
  const recommendedProducts = useMemo(() => {
    const cartCategories = [...new Set(cart.map(item => item.category))];
    return cartCategories.length > 0 ? 
      [{ id: 'rec1', name: 'Premium Gift Box', price: 49, image: 'https://picsum.photos/id/20/200/200', category: cartCategories[0] },
       { id: 'rec2', name: 'Extended Warranty', price: 29, image: 'https://picsum.photos/id/21/200/200', category: 'Service' },
       { id: 'rec3', name: 'Fast Charger', price: 39, image: 'https://picsum.photos/id/22/200/200', category: 'Accessories' }] : [];
  }, [cart]);
  
  // Calculate estimated delivery
  useEffect(() => {
    if (cart.length > 0) {
      const date = new Date();
      if (selectedShipping === 'overnight') {
        date.setDate(date.getDate() + 1);
      } else if (selectedShipping === 'express') {
        date.setDate(date.getDate() + 2);
      } else {
        date.setDate(date.getDate() + 5);
      }
      setEstimatedDelivery(date);
    }
  }, [selectedShipping, cart]);
  
  // Handle coupon application
  const handleApplyCoupon = () => {
    if (applyCoupon(couponCode)) {
      setCouponCode('');
    }
  };
  
  // Handle shipping change
  const handleShippingChange = (method) => {
    setSelectedShipping(method);
    updateShipping(method);
  };
  
  // Save for later
  const saveForLater = (item) => {
    setSavedItems([...savedItems, item]);
    removeFromCart(item.id, item.selectedColor, item.selectedSize);
    toast.success(`${item.name} saved for later`);
  };
  
  // Move to cart from saved
  const moveToCart = (item) => {
    setSavedItems(savedItems.filter(i => i.id !== item.id));
    // addToCart logic here
    toast.success(`${item.name} moved to cart`);
  };
  
  // Gift wrapping
  const addGiftWrapping = () => {
    toast.success(`Gift message added! +$5.99`);
    setShowGiftModal(false);
  };
  
  // Progressive loading animation
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };
  
  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 }
  };
  
  if (cart.length === 0 && savedItems.length === 0) {
    return (
      <div className="pt-32 pb-20 min-h-screen flex items-center justify-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md"
        >
          <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 flex items-center justify-center">
            <FiShoppingBag className="text-6xl text-blue-400" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-3">Your cart is empty</h2>
          <p className="text-gray-400 mb-8">Looks like you haven't added any items yet. Start exploring our amazing products!</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => onNavigate('shop')} className="px-8 py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold">
              Browse Products
            </button>
            <button onClick={() => onNavigate('wishlist')} className="px-8 py-3 rounded-full glass-effect text-white">
              View Wishlist
            </button>
          </div>
          
          {/* Featured products */}
          <div className="mt-12">
            <h3 className="text-white font-semibold mb-4">You might like</h3>
            <div className="grid grid-cols-2 gap-4">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="glass-effect rounded-xl p-3 text-center">
                  <div className="w-full h-24 bg-gray-700 rounded-lg mb-2 animate-pulse"></div>
                  <div className="text-white text-sm">Product {i}</div>
                  <div className="text-blue-400 text-sm">$99</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    );
  }
  
  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="container mx-auto px-4">
        {/* Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <button onClick={() => onNavigate('shop')} className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors group">
            <FiArrowLeft className="group-hover:-translate-x-1 transition" /> Continue Shopping
          </button>
          <div className="flex gap-3">
            <button className="p-2 rounded-full glass-effect hover:bg-white/10 transition">
              <FiShare2 className="text-gray-400" />
            </button>
            <button className="p-2 rounded-full glass-effect hover:bg-white/10 transition">
              <FiPrinter className="text-gray-400" />
            </button>
          </div>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items Section */}
          <div className="lg:col-span-2">
            {/* Cart Header */}
            <div className="glass-effect rounded-2xl p-4 mb-4">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-xl font-bold text-white">Your Cart</h2>
                  <p className="text-gray-400 text-sm">{totalItems} {totalItems === 1 ? 'item' : 'items'}</p>
                </div>
                <button onClick={clearCart} className="text-red-400 hover:text-red-300 text-sm flex items-center gap-1">
                  <FiTrash2 size={14} /> Clear All
                </button>
              </div>
            </div>
            
            {/* Cart Items List */}
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-4"
            >
              <AnimatePresence>
                {cart.map((item, idx) => (
                  <motion.div
                    key={`${item.id}-${item.selectedColor || ''}-${item.selectedSize || ''}`}
                    variants={itemVariants}
                    initial="hidden"
                    animate="visible"
                    exit={{ opacity: 0, x: -100 }}
                    transition={{ duration: 0.3 }}
                    whileHover={{ scale: 1.01 }}
                    className="glass-effect rounded-2xl p-4 hover:shadow-xl transition-all"
                  >
                    <div className="flex flex-col sm:flex-row gap-4">
                      {/* Product Image */}
                      <div className="relative group">
                        <img src={item.image} alt={item.name} className="w-28 h-28 rounded-xl object-cover" />
                        {item.discount > 0 && (
                          <div className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">
                            -{item.discount}%
                          </div>
                        )}
                      </div>
                      
                      {/* Product Details */}
                      <div className="flex-1">
                        <div className="flex flex-wrap justify-between gap-2">
                          <div>
                            <h3 className="text-white font-semibold text-lg">{item.name}</h3>
                            <p className="text-gray-400 text-sm">{item.category}</p>
                            {item.selectedColor && (
                              <p className="text-gray-500 text-xs mt-1">Color: {item.selectedColor}</p>
                            )}
                            {item.selectedSize && (
                              <p className="text-gray-500 text-xs">Size: {item.selectedSize}</p>
                            )}
                          </div>
                          <div className="text-right">
                            <div className="text-white font-bold text-xl">${item.price}</div>
                            {item.originalPrice && (
                              <div className="text-gray-500 line-through text-sm">${item.originalPrice}</div>
                            )}
                          </div>
                        </div>
                        
                        {/* Quantity Controls and Actions */}
                        <div className="flex flex-wrap items-center justify-between gap-3 mt-4">
                          <div className="flex items-center gap-2 glass-effect rounded-full px-3 py-1.5">
                            <button 
                              onClick={() => updateQuantity(item.id, item.quantity - 1, item.selectedColor, item.selectedSize)}
                              className="p-1 hover:bg-white/10 rounded-full transition-all"
                            >
                              <FiMinus className="text-white text-sm" />
                            </button>
                            <motion.span 
                              key={item.quantity}
                              initial={{ scale: 1.2 }}
                              animate={{ scale: 1 }}
                              className="text-white text-base w-8 text-center font-medium"
                            >
                              {item.quantity}
                            </motion.span>
                            <button 
                              onClick={() => updateQuantity(item.id, item.quantity + 1, item.selectedColor, item.selectedSize)}
                              className="p-1 hover:bg-white/10 rounded-full transition-all"
                            >
                              <FiPlus className="text-white text-sm" />
                            </button>
                          </div>
                          
                          <div className="flex gap-2">
                            <button 
                              onClick={() => saveForLater(item)}
                              className="p-2 rounded-full glass-effect hover:bg-white/10 transition-all group"
                              title="Save for later"
                            >
                              <FiHeart className="text-gray-400 group-hover:text-pink-400 transition" size={16} />
                            </button>
                            <button 
                              onClick={() => removeFromCart(item.id, item.selectedColor, item.selectedSize)}
                              className="p-2 rounded-full bg-red-500/20 hover:bg-red-500/40 transition-all group"
                            >
                              <FiTrash2 className="text-red-400 group-hover:text-red-300" size={16} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Delivery Estimate */}
                    <div className="mt-3 pt-3 border-t border-white/10 flex items-center gap-2 text-xs text-gray-500">
                      <FiClock size={12} />
                      <span>Estimated delivery: {estimatedDelivery?.toLocaleDateString()}</span>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
            
            {/* Saved for Later Section */}
            {savedItems.length > 0 && (
              <div className="mt-8">
                <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                  <FiHeart className="text-pink-400" /> Saved for Later ({savedItems.length})
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {savedItems.map(item => (
                    <div key={item.id} className="glass-effect rounded-xl p-3 flex gap-3">
                      <img src={item.image} className="w-16 h-16 rounded-lg object-cover" />
                      <div className="flex-1">
                        <h4 className="text-white font-medium text-sm">{item.name}</h4>
                        <p className="text-blue-400 text-sm">${item.price}</p>
                        <button onClick={() => moveToCart(item)} className="text-xs text-blue-400 hover:text-blue-300 mt-1">
                          Move to Cart
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {/* Recommended Products */}
            {recommendedProducts.length > 0 && (
              <div className="mt-8">
                <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                  <FiGift className="text-green-400" /> You May Also Like
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {recommendedProducts.map(product => (
                    <div key={product.id} className="glass-effect rounded-xl p-3 text-center group">
                      <img src={product.image} className="w-full h-24 object-cover rounded-lg mb-2" />
                      <div className="text-white text-sm font-medium">{product.name}</div>
                      <div className="text-blue-400 text-sm">${product.price}</div>
                      <button className="mt-2 w-full py-1 rounded-full glass-effect text-white text-xs opacity-0 group-hover:opacity-100 transition">
                        Add to Cart
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
          
          {/* Order Summary Section */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              {/* Summary Card */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-effect rounded-2xl p-6"
              >
                <h3 className="text-xl font-bold text-white mb-5 flex items-center gap-2">
                  <FiBox className="text-blue-400" /> Order Summary
                </h3>
                
                {/* Price Breakdown */}
                <div className="space-y-3">
                  <div className="flex justify-between text-gray-300">
                    <span>Subtotal ({totalItems} items)</span>
                    <span>${cartSummary.subtotal}</span>
                  </div>
                  
                  {discount > 0 && (
                    <div className="flex justify-between text-green-400">
                      <span className="flex items-center gap-1"><FiTag size={12} /> Discount</span>
                      <span>-${cartSummary.discount}</span>
                    </div>
                  )}
                  
                  <div className="flex justify-between text-gray-300">
                    <span className="flex items-center gap-1"><FiTruck size={12} /> Shipping</span>
                    <span>{cartSummary.shipping === '0.00' ? 'Free' : `$${cartSummary.shipping}`}</span>
                  </div>
                  
                  <div className="flex justify-between text-gray-300">
                    <span className="flex items-center gap-1"><FiPercent size={12} /> Tax (10%)</span>
                    <span>${cartSummary.tax}</span>
                  </div>
                  
                  {/* Shipping Options */}
                  <div className="pt-3 border-t border-white/10">
                    <label className="text-gray-300 text-sm block mb-2">Shipping Method</label>
                    <div className="space-y-2">
                      {Object.entries(shippingRates).map(([key, rate]) => (
                        <label key={key} className="flex items-center justify-between p-2 rounded-lg glass-effect cursor-pointer hover:bg-white/5">
                          <div className="flex items-center gap-2">
                            <input
                              type="radio"
                              name="shipping"
                              value={key}
                              checked={selectedShipping === key}
                              onChange={() => handleShippingChange(key)}
                              className="accent-blue-500"
                            />
                            <div>
                              <div className="text-white text-sm">{rate.name}</div>
                              <div className="text-gray-500 text-xs">{rate.days}</div>
                            </div>
                          </div>
                          <div className="text-white text-sm">
                            {rate.price === 0 ? 'Free' : `$${rate.price}`}
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>
                  
                  {/* Coupon Section */}
                  <div className="pt-3">
                    <label className="text-gray-300 text-sm block mb-2">Coupon Code</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                        placeholder="Enter code"
                        className="flex-1 px-3 py-2 rounded-xl glass-effect text-white text-sm focus:outline-none focus:border-blue-500 border border-white/10"
                      />
                      <button
                        onClick={handleApplyCoupon}
                        className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-medium hover:shadow-lg transition"
                      >
                        Apply
                      </button>
                    </div>
                    {cartSummary.couponApplied && (
                      <div className="mt-2 flex items-center justify-between bg-green-500/20 rounded-lg p-2">
                        <span className="text-green-400 text-xs">Coupon {cartSummary.couponApplied.code} applied!</span>
                        <button onClick={removeCoupon} className="text-red-400 text-xs">Remove</button>
                      </div>
                    )}
                    <div className="mt-2 flex flex-wrap gap-1">
                      {couponsList.slice(0, 3).map(coupon => (
                        <button
                          key={coupon}
                          onClick={() => setCouponCode(coupon)}
                          className="text-xs px-2 py-1 rounded-full glass-effect text-gray-400 hover:text-white"
                        >
                          {coupon}
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  {/* Gift Wrapping */}
                  <div className="pt-3">
                    <button
                      onClick={() => setShowGiftModal(true)}
                      className="w-full flex items-center justify-center gap-2 py-2 rounded-xl glass-effect text-gray-300 hover:text-white transition"
                    >
                      <FiGift /> Add Gift Wrapping (+$5.99)
                    </button>
                  </div>
                  
                  {/* Total */}
                  <div className="pt-4 border-t border-white/10 mt-2">
                    <div className="flex justify-between text-white text-xl font-bold">
                      <span>Total</span>
                      <span>${cartSummary.total}</span>
                    </div>
                    <p className="text-gray-500 text-xs mt-1">Including taxes and fees</p>
                  </div>
                  
                  {/* Checkout Button */}
                  <div className="pt-4 space-y-3">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => onNavigate('checkout')}
                      className="w-full py-4 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold text-lg flex items-center justify-center gap-2"
                    >
                      <FiCreditCard /> Proceed to Checkout
                    </motion.button>
                    
                    {/* Payment Methods */}
                    <div className="flex justify-center gap-3 pt-2">
                      <div className="w-10 h-6 bg-white/10 rounded text-center text-xs leading-6">Visa</div>
                      <div className="w-10 h-6 bg-white/10 rounded text-center text-xs leading-6">MC</div>
                      <div className="w-10 h-6 bg-white/10 rounded text-center text-xs leading-6">Amex</div>
                      <div className="w-10 h-6 bg-white/10 rounded text-center text-xs leading-6">PayPal</div>
                    </div>
                    
                    {/* Security Badges */}
                    <div className="flex justify-center gap-4 pt-3 text-gray-500 text-xs">
                      <span className="flex items-center gap-1"><FiShield /> Secure Checkout</span>
                      <span className="flex items-center gap-1"><FiRefreshCw /> 30-Day Returns</span>
                      <span className="flex items-center gap-1"><FiClock /> 24/7 Support</span>
                    </div>
                  </div>
                </div>
              </motion.div>
              
              {/* Trust Badges */}
              <div className="mt-6 glass-effect rounded-2xl p-4">
                <div className="flex justify-around">
                  <div className="text-center">
                    <FiShield className="text-green-400 text-2xl mx-auto mb-1" />
                    <div className="text-white text-xs">Secure</div>
                  </div>
                  <div className="text-center">
                    <FiTruck className="text-blue-400 text-2xl mx-auto mb-1" />
                    <div className="text-white text-xs">Fast</div>
                  </div>
                  <div className="text-center">
                    <FiRefreshCw className="text-purple-400 text-2xl mx-auto mb-1" />
                    <div className="text-white text-xs">Returns</div>
                  </div>
                  <div className="text-center">
                    <FiCheckCircle className="text-green-400 text-2xl mx-auto mb-1" />
                    <div className="text-white text-xs">Verified</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Gift Wrapping Modal */}
      <AnimatePresence>
        {showGiftModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowGiftModal(false)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 50 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-effect rounded-3xl max-w-md w-full p-6"
            >
              <h3 className="text-2xl font-bold text-white mb-4">Gift Wrapping</h3>
              <p className="text-gray-400 mb-4">Add a special touch to your order</p>
              <textarea
                value={giftMessage}
                onChange={(e) => setGiftMessage(e.target.value)}
                placeholder="Write your gift message..."
                className="w-full p-3 rounded-xl glass-effect text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 border border-white/10 mb-4"
                rows="4"
              />
              <div className="flex gap-3">
                <button onClick={addGiftWrapping} className="flex-1 py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold">
                  Add (+$5.99)
                </button>
                <button onClick={() => setShowGiftModal(false)} className="flex-1 py-3 rounded-full glass-effect text-white">
                  Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};