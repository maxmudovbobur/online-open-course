import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiX, FiShoppingBag, FiTrash2, FiPlus, FiMinus, 
  FiHeart, FiTag, FiTruck, FiShield, FiClock, 
  FiGift, FiArrowRight, FiPercent
} from 'react-icons/fi';
import { useCart } from '../hooks/useCart';

export const CartSidebar = ({ isOpen, onClose, onNavigate }) => {
  const { cart, totalItems, totalPrice, updateQuantity, removeFromCart, clearCart } = useCart();
  const [removingId, setRemovingId] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);
  
  // Handle remove with animation
  const handleRemove = (id) => {
    setRemovingId(id);
    setTimeout(() => {
      removeFromCart(id);
      setRemovingId(null);
    }, 300);
  };
  
  // Checkout click effect
  const handleCheckout = () => {
    setShowConfetti(true);
    setTimeout(() => {
      setShowConfetti(false);
      onClose();
      onNavigate('checkout');
    }, 500);
  };
  
  // Delivery estimate
  const getDeliveryEstimate = () => {
    const date = new Date();
    date.setDate(date.getDate() + 3);
    return date.toLocaleDateString();
  };
  
  // Free shipping check
  const isFreeShipping = totalPrice > 99;
  const shippingCost = isFreeShipping ? 0 : 5.99;
  const finalTotal = totalPrice + shippingCost;
  
  // Recommended products
  const recommendedItems = [
    { id: 'rec1', name: 'Screen Protector', price: 19.99, image: 'https://picsum.photos/id/0/80/80' },
    { id: 'rec2', name: 'Phone Case', price: 29.99, image: 'https://picsum.photos/id/1/80/80' },
    { id: 'rec3', name: 'Fast Charger', price: 39.99, image: 'https://picsum.photos/id/2/80/80' },
  ];
  
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
          />
          
          {/* Sidebar */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md glass-effect z-50 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="p-4 border-b border-white/10 flex justify-between items-center bg-gradient-to-r from-blue-500/10 to-purple-500/10">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
                  <FiShoppingBag className="text-white text-sm" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white">Your Cart</h2>
                  <p className="text-xs text-gray-400">{totalItems} {totalItems === 1 ? 'item' : 'items'}</p>
                </div>
              </div>
              <div className="flex gap-2">
                {cart.length > 0 && (
                  <button
                    onClick={clearCart}
                    className="p-2 rounded-full hover:bg-white/10 transition-all text-red-400 text-sm"
                    title="Clear all"
                  >
                    <FiTrash2 size={16} />
                  </button>
                )}
                <button onClick={onClose} className="p-2 rounded-full hover:bg-white/10 transition-all">
                  <FiX className="text-white" size={20} />
                </button>
              </div>
            </div>
            
            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {cart.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center py-12"
                >
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-white/5 flex items-center justify-center">
                    <FiShoppingBag className="text-4xl text-gray-500" />
                  </div>
                  <p className="text-gray-400 mb-2">Your cart is empty</p>
                  <p className="text-gray-500 text-sm mb-6">Add some products to get started</p>
                  <button
                    onClick={() => { onClose(); onNavigate('shop'); }}
                    className="px-6 py-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm"
                  >
                    Browse Products
                  </button>
                  
                  {/* Recommended items when empty */}
                  <div className="mt-8">
                    <p className="text-gray-400 text-sm mb-3 flex items-center gap-1"><FiHeart className="text-pink-400" /> You might like</p>
                    <div className="space-y-2">
                      {recommendedItems.map(item => (
                        <div key={item.id} className="glass-effect rounded-xl p-2 flex gap-2">
                          <img src={item.image} className="w-12 h-12 rounded-lg object-cover" />
                          <div className="flex-1 text-left">
                            <div className="text-white text-xs">{item.name}</div>
                            <div className="text-blue-400 text-xs">${item.price}</div>
                          </div>
                          <button className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 text-xs">Add</button>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ) : (
                cart.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    transition={{ duration: 0.3 }}
                    className={`glass-effect rounded-xl p-3 flex gap-3 transition-all ${
                      removingId === item.id ? 'opacity-50 scale-95' : ''
                    }`}
                  >
                    {/* Product Image */}
                    <div className="relative">
                      <img src={item.image} className="w-16 h-16 rounded-lg object-cover" />
                      {item.discount > 0 && (
                        <div className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] px-1 rounded-full">
                          -{item.discount}%
                        </div>
                      )}
                    </div>
                    
                    {/* Product Info */}
                    <div className="flex-1">
                      <div className="flex justify-between">
                        <h3 className="text-white font-medium text-sm line-clamp-1">{item.name}</h3>
                        <button 
                          onClick={() => handleRemove(item.id)}
                          className="text-gray-500 hover:text-red-400 transition"
                        >
                          <FiTrash2 size={12} />
                        </button>
                      </div>
                      <p className="text-blue-400 text-sm font-semibold">${item.price}</p>
                      
                      {/* Quantity Controls */}
                      <div className="flex items-center gap-2 mt-2">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 transition flex items-center justify-center"
                        >
                          <FiMinus size={10} className="text-white" />
                        </button>
                        <motion.span 
                          key={item.quantity}
                          initial={{ scale: 1.2 }}
                          animate={{ scale: 1 }}
                          className="text-white text-xs w-5 text-center font-medium"
                        >
                          {item.quantity}
                        </motion.span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 transition flex items-center justify-center"
                        >
                          <FiPlus size={10} className="text-white" />
                        </button>
                      </div>
                    </div>
                    
                    {/* Total Price */}
                    <div className="text-right">
                      <div className="text-white text-sm font-bold">
                        ${(item.price * item.quantity).toFixed(2)}
                      </div>
                      {item.originalPrice && (
                        <div className="text-gray-500 text-[10px] line-through">
                          ${item.originalPrice * item.quantity}
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))
              )}
            </div>
            
            {/* Footer */}
            {cart.length > 0 && (
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="border-t border-white/10 p-4 space-y-3"
              >
                {/* Price Breakdown */}
                <div className="space-y-2">
                  <div className="flex justify-between text-gray-400 text-sm">
                    <span>Subtotal</span>
                    <span>${totalPrice.toFixed(2)}</span>
                  </div>
                  
                  <div className="flex justify-between text-gray-400 text-sm">
                    <span className="flex items-center gap-1"><FiTruck size={10} /> Shipping</span>
                    <span>{isFreeShipping ? 'Free' : `$${shippingCost.toFixed(2)}`}</span>
                  </div>
                  
                  <div className="flex justify-between text-gray-400 text-sm">
                    <span className="flex items-center gap-1"><FiShield size={10} /> Tax (10%)</span>
                    <span>${(totalPrice * 0.1).toFixed(2)}</span>
                  </div>
                  
                  <div className="pt-2 border-t border-white/10">
                    <div className="flex justify-between text-white font-bold">
                      <span>Total</span>
                      <span className="text-xl">${(finalTotal + totalPrice * 0.1).toFixed(2)}</span>
                    </div>
                    {isFreeShipping && (
                      <p className="text-green-400 text-xs mt-1 flex items-center gap-1">
                        <FiTruck size={10} /> Free shipping applied!
                      </p>
                    )}
                  </div>
                </div>
                
                {/* Delivery Estimate */}
                <div className="flex items-center gap-2 text-xs text-gray-500 bg-white/5 rounded-lg p-2">
                  <FiClock size={12} />
                  <span>Estimated delivery: {getDeliveryEstimate()}</span>
                </div>
                
                {/* Action Buttons */}
                <div className="flex gap-3">
                  <button
                    onClick={() => { onClose(); onNavigate('cart'); }}
                    className="flex-1 py-2.5 rounded-full glass-effect text-white text-sm font-medium hover:bg-white/10 transition"
                  >
                    View Cart
                  </button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleCheckout}
                    className="flex-1 py-2.5 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-medium flex items-center justify-center gap-2"
                  >
                    Checkout <FiArrowRight size={14} />
                  </motion.button>
                </div>
                
                {/* Trust Badges */}
                <div className="flex justify-center gap-4 pt-2 text-gray-500 text-[10px]">
                  <span className="flex items-center gap-1"><FiShield /> Secure Payment</span>
                  <span className="flex items-center gap-1"><FiGift /> Gift-ready</span>
                  <span className="flex items-center gap-1"><FiClock /> 24/7 Support</span>
                </div>
              </motion.div>
            )}
          </motion.div>
          
          {/* Confetti Effect */}
          {showConfetti && (
            <div className="fixed inset-0 pointer-events-none z-50">
              {[...Array(50)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ x: '50%', y: '50%', scale: 0, opacity: 1 }}
                  animate={{ x: `${Math.random() * 100}%`, y: `${Math.random() * 100}%`, scale: Math.random(), opacity: 0 }}
                  transition={{ duration: 0.8, delay: Math.random() * 0.3 }}
                  className="absolute w-2 h-2 rounded-full"
                  style={{ backgroundColor: ['#3b82f6', '#8b5cf6', '#ec4899', '#10b981', '#f59e0b'][i % 5] }}
                />
              ))}
            </div>
          )}
        </>
      )}
    </AnimatePresence>
  );
};