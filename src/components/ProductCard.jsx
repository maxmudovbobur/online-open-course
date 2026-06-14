import React, { useState, useRef, useEffect } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { 
  FiShoppingCart, FiHeart, FiEye, FiStar, FiCheck, 
  FiAlertCircle, FiTruck, FiClock, FiTrendingUp
} from 'react-icons/fi';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';
import { useWishlist } from '../hooks/useWishlist';
import toast from 'react-hot-toast';

export const ProductCard = ({ product, onQuickView }) => {
  const { addToCart } = useCart();
  const { user } = useAuth();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  
  const [isHovered, setIsHovered] = useState(false);
  const [isAdded, setIsAdded] = useState(false);
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0] || null);
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] || null);
  const [isWishlisted, setIsWishlisted] = useState(() => isInWishlist(product.id));
  const cardRef = useRef(null);
  
  // 3D Tilt effect
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-100, 100], [15, -15]);
  const rotateY = useTransform(x, [-100, 100], [-15, 15]);
  
  // Wishlist status sync
  useEffect(() => {
    setIsWishlisted(isInWishlist(product.id));
  }, [product.id, isInWishlist]);
  
  const handleMouseMove = (e) => {
    if (!cardRef.current || !isHovered) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct * 100);
    y.set(yPct * 100);
  };
  
  const handleAddToCart = (e) => {
    e.stopPropagation();
    if (!user) {
      toast.error('Please login to add items to cart');
      return;
    }
    addToCart(product, 1);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };
  
  const handleWishlist = (e) => {
    e.stopPropagation();
    if (!user) {
      toast.error('Please login to add to wishlist');
      return;
    }
    if (isWishlisted) {
      removeFromWishlist(product.id);
      setIsWishlisted(false);
    } else {
      addToWishlist(product);
      setIsWishlisted(true);
    }
  };
  
  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    
    return (
      <div className="flex items-center gap-0.5">
        {[...Array(fullStars)].map((_, i) => (
          <FiStar key={`full-${i}`} className="text-yellow-400 fill-yellow-400 text-sm" />
        ))}
        {hasHalfStar && (
          <div className="relative">
            <FiStar className="text-gray-500 text-sm" />
            <FiStar className="absolute inset-0 text-yellow-400 fill-yellow-400 text-sm clip-half" />
          </div>
        )}
        {[...Array(emptyStars)].map((_, i) => (
          <FiStar key={`empty-${i}`} className="text-gray-500 text-sm" />
        ))}
      </div>
    );
  };
  
  const getStockStatus = () => {
    if (product.stock > 50) return { text: 'In Stock', color: 'text-green-400', icon: <FiCheck size={12} /> };
    if (product.stock > 10) return { text: 'Low Stock', color: 'text-yellow-400', icon: <FiAlertCircle size={12} /> };
    return { text: 'Almost Gone', color: 'text-red-400', icon: <FiAlertCircle size={12} /> };
  };
  
  const stockStatus = getStockStatus();
  
  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true, margin: "-50px" }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => {
        setIsHovered(false);
        x.set(0);
        y.set(0);
      }}
      onMouseMove={handleMouseMove}
      onClick={() => onQuickView(product)}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
        transition: 'transform 0.1s ease-out'
      }}
      className="group relative glass-effect rounded-2xl overflow-hidden cursor-pointer transform-gpu"
    >
      {/* Image Container */}
      <div className="relative overflow-hidden aspect-square">
        <motion.img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
          animate={{ scale: isHovered ? 1.1 : 1 }}
          transition={{ duration: 0.4 }}
        />
        
        {/* Overlay with actions */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center gap-3 z-10"
        >
          <motion.button
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="p-3 rounded-full bg-white text-gray-900 hover:bg-gray-100 transition-all shadow-lg"
          >
            <FiEye className="text-xl" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleAddToCart}
            className="p-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:shadow-lg transition-all shadow-lg"
          >
            {isAdded ? <FiCheck className="text-xl" /> : <FiShoppingCart className="text-xl" />}
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleWishlist}
            className={`p-3 rounded-full transition-all shadow-lg ${
              isWishlisted 
                ? 'bg-pink-500 text-white' 
                : 'bg-white/20 text-white hover:bg-white/30'
            }`}
          >
            <FiHeart className={`text-xl ${isWishlisted ? 'fill-white' : ''}`} />
          </motion.button>
        </motion.div>
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2 z-10">
          {product.discount > 0 && (
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-2 py-1 rounded-lg text-xs font-bold shadow-lg"
            >
              -{product.discount}%
            </motion.div>
          )}
          {product.isNew && (
            <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-2 py-1 rounded-lg text-xs font-bold shadow-lg">
              NEW
            </div>
          )}
          {product.isBestseller && (
            <div className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-2 py-1 rounded-lg text-xs font-bold shadow-lg">
              ⭐ BESTSELLER
            </div>
          )}
        </div>
        
        {/* Stock Status Badge */}
        <div className={`absolute bottom-3 left-3 z-10 flex items-center gap-1 px-2 py-1 rounded-lg glass-effect ${stockStatus.color} text-xs font-medium`}>
          {stockStatus.icon}
          <span>{stockStatus.text}</span>
        </div>
        
        {/* Quick View Badge */}
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute bottom-3 right-3 z-10 bg-black/70 text-white text-xs px-2 py-1 rounded-lg"
          >
            Quick View
          </motion.div>
        )}
      </div>
      
      {/* Content */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-blue-400 capitalize font-medium">{product.category}</span>
          <div className="flex items-center gap-1">
            {renderStars(product.rating)}
            <span className="text-xs text-gray-400 ml-1">({product.reviews?.toLocaleString() || '0'})</span>
          </div>
        </div>
        
        <h3 className="text-white font-semibold text-lg mb-1 line-clamp-1 group-hover:text-blue-400 transition">
          {product.name}
        </h3>
        
        {/* Brand */}
        {product.brand && (
          <p className="text-gray-500 text-xs mb-2">{product.brand}</p>
        )}
        
        {/* Color Options */}
        {product.colors && product.colors.length > 0 && (
          <div className="flex items-center gap-1 mb-3" onClick={(e) => e.stopPropagation()}>
            {product.colors.slice(0, 3).map((color) => (
              <button
                key={color}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedColor(color);
                }}
                className={`w-4 h-4 rounded-full border-2 transition-all ${
                  selectedColor === color ? 'border-white scale-110' : 'border-transparent'
                }`}
                style={{ backgroundColor: color.toLowerCase() }}
                title={color}
              />
            ))}
            {product.colors.length > 3 && (
              <span className="text-gray-500 text-xs ml-1">+{product.colors.length - 3}</span>
            )}
          </div>
        )}
        
        {/* Price */}
        <div className="flex items-center gap-2 mb-3">
          <span className="text-2xl font-bold text-white">${product.price}</span>
          {product.originalPrice && (
            <span className="text-gray-400 line-through text-sm">
              ${product.originalPrice}
            </span>
          )}
        </div>
        
        {/* Shipping info */}
        <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
          <FiTruck size={12} />
          <span>Free shipping on orders $99+</span>
        </div>
        
        {/* Add to Cart Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleAddToCart}
          className="w-full py-2.5 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium hover:shadow-lg hover:shadow-blue-500/25 transition-all flex items-center justify-center gap-2"
        >
          {isAdded ? (
            <>
              <FiCheck className="text-lg" />
              Added!
            </>
          ) : (
            <>
              <FiShoppingCart className="text-lg" />
              Add to Cart
            </>
          )}
        </motion.button>
      </div>
      
      {/* Hover Glow Effect */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 1 : 0 }}
        className="absolute inset-0 pointer-events-none rounded-2xl"
        style={{
          boxShadow: '0 0 20px rgba(59,130,246,0.3)',
          transition: 'opacity 0.3s ease'
        }}
      />
    </motion.div>
  );
};

// Add this CSS to your global styles
const style = document.createElement('style');
style.textContent = `
  .clip-half {
    clip-path: polygon(0 0, 50% 0, 50% 100%, 0 100%);
  }
  .line-clamp-1 {
    display: -webkit-box;
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
`;
document.head.appendChild(style);