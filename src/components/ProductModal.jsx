import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiX, FiShoppingCart, FiHeart, FiStar, FiMinus, FiPlus, 
  FiCheck, FiShare2, FiCopy, FiChevronLeft, FiChevronRight,
  FiZoomIn, FiTruck, FiShield, FiClock, FiRefreshCw,
  FiPackage, FiMapPin, FiMessageCircle, FiThumbsUp
} from 'react-icons/fi';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';
import toast from 'react-hot-toast';

export const ProductModal = ({ product, onClose }) => {
  const { addToCart } = useCart();
  const { user } = useAuth();
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [activeImage, setActiveImage] = useState(0);
  const [isAdded, setIsAdded] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [showZoom, setShowZoom] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({ x: 0, y: 0 });
  const [activeTab, setActiveTab] = useState('details');
  const [copied, setCopied] = useState(false);
  const imageRef = useRef(null);
  
  // Mock reviews
  const reviews = [
    { id: 1, name: "John D.", rating: 5, comment: "Excellent product! Very satisfied.", date: "2024-01-15", helpful: 45 },
    { id: 2, name: "Sarah M.", rating: 4, comment: "Good quality, fast shipping.", date: "2024-01-10", helpful: 32 },
    { id: 3, name: "Mike R.", rating: 5, comment: "Best purchase I've made!", date: "2024-01-05", helpful: 67 },
  ];
  
  // Related products (mock)
  const relatedProducts = [
    { id: 'r1', name: 'Related Product 1', price: 49, image: 'https://picsum.photos/id/10/100/100' },
    { id: 'r2', name: 'Related Product 2', price: 79, image: 'https://picsum.photos/id/11/100/100' },
    { id: 'r3', name: 'Related Product 3', price: 99, image: 'https://picsum.photos/id/12/100/100' },
  ];
  
  useEffect(() => {
    if (product) {
      setQuantity(1);
      setSelectedColor(product.colors?.[0] || null);
      setSelectedSize(product.sizes?.[0] || null);
      setActiveImage(0);
      setIsAdded(false);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [product]);
  
  if (!product) return null;
  
  const handleAddToCart = () => {
    if (!user) {
      toast.error('Please login to add items to cart');
      return;
    }
    addToCart(product, quantity, selectedColor, selectedSize);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };
  
  const handleWishlist = () => {
    if (!user) {
      toast.error('Please login to add to wishlist');
      return;
    }
    setIsWishlisted(!isWishlisted);
    toast.success(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist');
  };
  
  const handleShare = async () => {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      toast.success('Link copied to clipboard!');
    } catch (err) {
      toast.error('Failed to copy link');
    }
  };
  
  const handleZoom = (e) => {
    if (!imageRef.current || !showZoom) return;
    const rect = imageRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPosition({ x, y });
  };
  
  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    return (
      <div className="flex items-center gap-0.5">
        {[...Array(fullStars)].map((_, i) => (
          <FiStar key={i} className="text-yellow-400 fill-yellow-400 text-sm" />
        ))}
        {hasHalfStar && (
          <div className="relative">
            <FiStar className="text-gray-500 text-sm" />
            <FiStar className="absolute inset-0 text-yellow-400 fill-yellow-400 text-sm" style={{ clipPath: 'polygon(0 0, 50% 0, 50% 100%, 0 100%)' }} />
          </div>
        )}
      </div>
    );
  };
  
  const deliveryEstimate = () => {
    const date = new Date();
    date.setDate(date.getDate() + 3);
    return date.toLocaleDateString();
  };
  
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 50 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 50 }}
          onClick={(e) => e.stopPropagation()}
          className="relative max-w-6xl w-full max-h-[90vh] overflow-y-auto glass-effect rounded-3xl"
        >
          {/* Header Actions */}
          <div className="absolute top-4 right-4 z-20 flex gap-2">
            <button
              onClick={handleShare}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-all"
              title="Share"
            >
              {copied ? <FiCheck className="text-green-400" /> : <FiShare2 className="text-white" />}
            </button>
            <button
              onClick={handleWishlist}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-all"
              title="Add to wishlist"
            >
              <FiHeart className={`text-xl ${isWishlisted ? 'fill-pink-500 text-pink-500' : 'text-white'}`} />
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-all"
            >
              <FiX className="text-white text-xl" />
            </button>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-6">
            {/* Images Section */}
            <div>
              {/* Main Image with Zoom */}
              <div 
                className="relative rounded-2xl overflow-hidden mb-4 cursor-zoom-in"
                onMouseEnter={() => setShowZoom(true)}
                onMouseLeave={() => setShowZoom(false)}
                onMouseMove={handleZoom}
                ref={imageRef}
              >
                <motion.img
                  key={activeImage}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  src={product.images?.[activeImage] || product.image}
                  alt={product.name}
                  className="w-full rounded-2xl"
                />
                {showZoom && (
                  <div 
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      backgroundImage: `url(${product.images?.[activeImage] || product.image})`,
                      backgroundPosition: `${zoomPosition.x}% ${zoomPosition.y}%`,
                      backgroundSize: '200%',
                      backgroundRepeat: 'no-repeat',
                      opacity: 0.8
                    }}
                  />
                )}
                {product.discount > 0 && (
                  <div className="absolute top-4 left-4 bg-gradient-to-r from-red-500 to-orange-500 text-white px-3 py-1 rounded-full text-sm font-bold z-10">
                    -{product.discount}%
                  </div>
                )}
                <button 
                  onClick={() => setShowZoom(!showZoom)}
                  className="absolute bottom-4 right-4 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition"
                >
                  <FiZoomIn size={18} />
                </button>
              </div>
              
              {/* Thumbnail Gallery */}
              {product.images && product.images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {product.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImage(idx)}
                      className={`relative w-20 h-20 rounded-lg overflow-hidden border-2 transition-all flex-shrink-0 ${
                        activeImage === idx ? 'border-blue-500' : 'border-transparent'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                      {activeImage === idx && (
                        <div className="absolute inset-0 bg-blue-500/20" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
            
            {/* Product Info Section */}
            <div>
              {/* Category & Rating */}
              <div className="flex items-center gap-2 mb-3 flex-wrap">
                <span className="text-sm text-blue-400 capitalize bg-blue-500/20 px-2 py-0.5 rounded-full">
                  {product.category}
                </span>
                <div className="flex items-center gap-1">
                  {renderStars(product.rating)}
                  <span className="text-sm text-gray-400 ml-1">
                    ({product.reviews?.toLocaleString() || '0'} reviews)
                  </span>
                </div>
              </div>
              
              {/* Title */}
              <h2 className="text-3xl font-bold text-white mb-3">{product.name}</h2>
              
              {/* Brand */}
              {product.brand && (
                <p className="text-gray-400 text-sm mb-4">Brand: <span className="text-white">{product.brand}</span></p>
              )}
              
              {/* Price */}
              <div className="flex items-center gap-3 mb-6">
                <span className="text-4xl font-bold text-white">${product.price}</span>
                {product.originalPrice && (
                  <span className="text-xl text-gray-400 line-through">${product.originalPrice}</span>
                )}
                {product.discount > 0 && (
                  <span className="text-green-400 font-semibold">Save ${product.originalPrice - product.price}</span>
                )}
              </div>
              
              {/* Tabs */}
              <div className="flex gap-2 border-b border-white/10 mb-4">
                {['details', 'shipping', 'reviews'].map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-2 capitalize transition ${
                      activeTab === tab 
                        ? 'text-blue-400 border-b-2 border-blue-400' 
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              
              {/* Tab Content */}
              <div className="mb-6 min-h-[120px]">
                {activeTab === 'details' && (
                  <p className="text-gray-300 leading-relaxed">{product.description || 'Premium quality product with excellent features. Satisfaction guaranteed.'}</p>
                )}
                {activeTab === 'shipping' && (
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-gray-300">
                      <FiTruck className="text-blue-400" />
                      <span>Free shipping on orders over $99</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-300">
                      <FiClock className="text-blue-400" />
                      <span>Estimated delivery: {deliveryEstimate()}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-300">
                      <FiRefreshCw className="text-blue-400" />
                      <span>30-day easy returns</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-300">
                      <FiShield className="text-blue-400" />
                      <span>2-year warranty included</span>
                    </div>
                  </div>
                )}
                {activeTab === 'reviews' && (
                  <div className="space-y-3 max-h-[200px] overflow-y-auto">
                    {reviews.map(review => (
                      <div key={review.id} className="border-b border-white/10 pb-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white text-sm">
                              {review.name[0]}
                            </div>
                            <div>
                              <p className="text-white text-sm font-medium">{review.name}</p>
                              <div className="flex items-center gap-1">
                                {renderStars(review.rating)}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <button className="text-gray-500 hover:text-blue-400 text-xs flex items-center gap-1">
                              <FiThumbsUp size={12} /> {review.helpful}
                            </button>
                          </div>
                        </div>
                        <p className="text-gray-400 text-sm mt-1">{review.comment}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              
              {/* Colors */}
              {product.colors && product.colors.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-white font-semibold mb-2">Color:</h3>
                  <div className="flex flex-wrap gap-2">
                    {product.colors.map((color) => (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`px-4 py-2 rounded-full text-sm transition-all ${
                          selectedColor === color
                            ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                            : 'glass-effect text-gray-300 hover:text-white'
                        }`}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              
              {/* Sizes */}
              {product.sizes && product.sizes.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-white font-semibold mb-2">Size:</h3>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`w-12 h-12 rounded-full text-sm transition-all ${
                          selectedSize === size
                            ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                            : 'glass-effect text-gray-300 hover:text-white'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              
              {/* Quantity & Add to Cart */}
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <div className="flex items-center gap-3 glass-effect rounded-full px-4 py-2">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-1 hover:bg-white/10 rounded-full transition-all"
                  >
                    <FiMinus className="text-white" />
                  </button>
                  <motion.span 
                    key={quantity}
                    initial={{ scale: 1.2 }}
                    animate={{ scale: 1 }}
                    className="text-white font-semibold w-8 text-center"
                  >
                    {quantity}
                  </motion.span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-1 hover:bg-white/10 rounded-full transition-all"
                  >
                    <FiPlus className="text-white" />
                  </button>
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleAddToCart}
                  className="flex-1 py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-blue-500/25 transition-all"
                >
                  {isAdded ? (
                    <>
                      <FiCheck className="text-xl" />
                      Added to Cart!
                    </>
                  ) : (
                    <>
                      <FiShoppingCart className="text-xl" />
                      Add to Cart - ${(product.price * quantity).toFixed(2)}
                    </>
                  )}
                </motion.button>
              </div>
              
              {/* Stock & Delivery Info */}
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  {product.stock > 0 ? (
                    <span className="text-green-400 flex items-center gap-1">
                      <FiCheck size={14} /> In Stock ({product.stock} available)
                    </span>
                  ) : (
                    <span className="text-red-400 flex items-center gap-1">
                      <FiX size={14} /> Out of Stock
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2 text-gray-400">
                  <FiPackage size={14} />
                  <span>Free shipping on orders $99+</span>
                </div>
                <div className="flex items-center gap-2 text-gray-400">
                  <FiMapPin size={14} />
                  <span>Ships from United States</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Related Products */}
          <div className="border-t border-white/10 p-6">
            <h3 className="text-white font-semibold mb-4">You May Also Like</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {relatedProducts.map(rel => (
                <div key={rel.id} className="glass-effect rounded-xl p-2 text-center cursor-pointer hover:scale-105 transition">
                  <img src={rel.image} className="w-full h-20 object-cover rounded-lg mb-2" />
                  <p className="text-white text-xs">{rel.name}</p>
                  <p className="text-blue-400 text-sm font-semibold">${rel.price}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};