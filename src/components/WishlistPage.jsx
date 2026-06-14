import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiHeart, FiTrash2, FiShoppingCart, FiArrowLeft, 
  FiShare2, FiMove, FiX, FiGrid, FiList, FiSearch,
  FiCheckCircle, FiTruck, FiShield, FiClock, FiTag
} from 'react-icons/fi';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';
import { useWishlist } from '../hooks/useWishlist';
import toast from 'react-hot-toast';

export const WishlistPage = ({ onNavigate }) => {
  const { user } = useAuth();
  const { addToCart } = useCart();
  const { wishlist, wishlistCount, removeFromWishlist, clearWishlist } = useWishlist();
  const [viewMode, setViewMode] = useState('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItems, setSelectedItems] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [sortBy, setSortBy] = useState('date');
  
  // Filter wishlist by search
  const filteredWishlist = wishlist.filter(item =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.category?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.brand?.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  // Sort wishlist
  const sortedWishlist = [...filteredWishlist].sort((a, b) => {
    if (sortBy === 'price_asc') return a.price - b.price;
    if (sortBy === 'price_desc') return b.price - a.price;
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    return 0;
  });
  
  // Remove selected items
  const removeSelected = () => {
    if (selectedItems.length === 0) return;
    selectedItems.forEach(id => removeFromWishlist(id));
    setSelectedItems([]);
    toast.success(`${selectedItems.length} items removed`);
  };
  
  // Move selected to cart
  const moveSelectedToCart = () => {
    const selectedProducts = wishlist.filter(item => selectedItems.includes(item.id));
    if (selectedProducts.length === 0) return;
    
    setIsLoading(true);
    selectedProducts.forEach(product => addToCart(product));
    selectedItems.forEach(id => removeFromWishlist(id));
    setSelectedItems([]);
    toast.success(`${selectedProducts.length} items moved to cart`);
    setIsLoading(false);
  };
  
  // Move all to cart
  const moveAllToCart = () => {
    if (wishlist.length === 0) return;
    
    setIsLoading(true);
    wishlist.forEach(item => addToCart(item));
    clearWishlist();
    setSelectedItems([]);
    toast.success(`All ${wishlist.length} items moved to cart! 🎉`);
    setIsLoading(false);
  };
  
  // Select/Deselect all
  const toggleSelectAll = () => {
    if (selectedItems.length === sortedWishlist.length) {
      setSelectedItems([]);
    } else {
      setSelectedItems(sortedWishlist.map(item => item.id));
    }
  };
  
  // Share wishlist
  const shareWishlist = async () => {
    const wishlistData = sortedWishlist.map(item => `${item.name} - $${item.price}`).join('\n');
    try {
      await navigator.clipboard.writeText(`🌟 My GlobalShop Wishlist 🌟\n\n${wishlistData}\n\nTotal: $${totalPrice.toFixed(2)}`);
      toast.success('Wishlist copied to clipboard!');
    } catch (err) {
      toast.error('Failed to copy');
    }
  };
  
  const totalPrice = wishlist.reduce((sum, item) => sum + item.price, 0);
  const totalSavings = wishlist.reduce((sum, item) => sum + (item.originalPrice - item.price || 0), 0);
  
  if (!user) {
    return (
      <div className="pt-32 pb-20 min-h-screen flex items-center justify-center">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center max-w-md">
          <div className="w-28 h-28 mx-auto mb-6 rounded-full bg-gradient-to-r from-pink-500/20 to-purple-500/20 flex items-center justify-center">
            <FiHeart className="text-5xl text-pink-400" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-3">Please Login First</h2>
          <p className="text-gray-400 mb-8">Sign in to view and manage your wishlist</p>
          <div className="flex gap-4 justify-center">
            <button onClick={() => onNavigate('login')} className="px-8 py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold shadow-lg">Login</button>
            <button onClick={() => onNavigate('register')} className="px-8 py-3 rounded-full glass-effect text-white font-semibold">Register</button>
          </div>
        </motion.div>
      </div>
    );
  }
  
  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header Navigation */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <button onClick={() => onNavigate('shop')} className="flex items-center gap-2 text-gray-400 hover:text-white transition-all group">
            <FiArrowLeft className="group-hover:-translate-x-1 transition" /> 
            <span>Continue Shopping</span>
          </button>
          
          <div className="flex gap-3">
            <button onClick={shareWishlist} className="p-2.5 rounded-full glass-effect hover:bg-white/10 transition-all" title="Share Wishlist">
              <FiShare2 className="text-gray-400" size={18} />
            </button>
            <div className="flex gap-1 glass-effect rounded-xl p-1">
              <button onClick={() => setViewMode('grid')} className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-md' : 'text-gray-400 hover:text-white'}`}>
                <FiGrid size={16} />
              </button>
              <button onClick={() => setViewMode('list')} className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-md' : 'text-gray-400 hover:text-white'}`}>
                <FiList size={16} />
              </button>
            </div>
          </div>
        </div>
        
        {/* Title Section */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full glass-effect mb-4">
            <FiHeart className="text-pink-400" />
            <span className="text-pink-400 text-sm font-semibold">Your Collection</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            My <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">Wishlist</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Products you've saved for later — {wishlistCount} {wishlistCount === 1 ? 'item' : 'items'} in total
          </p>
        </div>
        
        {/* Search and Sort Bar */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex-1 relative">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search in wishlist by name, category or brand..."
              className="w-full pl-11 pr-4 py-3 rounded-xl glass-effect text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 border border-white/10 transition-all"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition">
                <FiX size={16} />
              </button>
            )}
          </div>
          
          {/* SORT SELECT - FAQAT YOZUV RANGI QORA, ORQA FON O'ZGARMAGAN */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-5 py-3 rounded-xl glass-effect text-white focus:outline-none focus:border-blue-500 border border-white/10 cursor-pointer"
          >
            <option value="date" className="text-black bg-white">📅 Sort by: Date added</option>
            <option value="price_asc" className="text-black bg-white">💰 Sort by: Price (Low to High)</option>
            <option value="price_desc" className="text-black bg-white">💰 Sort by: Price (High to Low)</option>
            <option value="name" className="text-black bg-white">🔤 Sort by: Name A-Z</option>
          </select>
        </div>
        
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          <div className="glass-effect rounded-2xl p-4 text-center group hover:scale-105 transition-all">
            <div className="text-3xl mb-2">📦</div>
            <div className="text-2xl font-bold text-white">{wishlistCount}</div>
            <div className="text-gray-400 text-sm">Total Items</div>
          </div>
          <div className="glass-effect rounded-2xl p-4 text-center group hover:scale-105 transition-all">
            <div className="text-3xl mb-2">💰</div>
            <div className="text-2xl font-bold text-white">${totalPrice.toFixed(2)}</div>
            <div className="text-gray-400 text-sm">Total Value</div>
          </div>
          <div className="glass-effect rounded-2xl p-4 text-center group hover:scale-105 transition-all">
            <div className="text-3xl mb-2">🔥</div>
            <div className="text-2xl font-bold text-green-400">${totalSavings.toFixed(2)}</div>
            <div className="text-gray-400 text-sm">Potential Savings</div>
          </div>
          <div className="glass-effect rounded-2xl p-4 text-center group hover:scale-105 transition-all">
            <div className="text-3xl mb-2">⭐</div>
            <div className="text-2xl font-bold text-white">{wishlist.filter(p => p.rating >= 4.5).length}</div>
            <div className="text-gray-400 text-sm">Premium Items</div>
          </div>
        </div>
        
        {/* Bulk Actions Bar */}
        {wishlistCount > 0 && (
          <div className="flex flex-wrap justify-between items-center gap-3 mb-6 p-4 glass-effect rounded-2xl">
            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={selectedItems.length === sortedWishlist.length && sortedWishlist.length > 0}
                  onChange={toggleSelectAll}
                  className="w-5 h-5 rounded accent-blue-500 cursor-pointer"
                />
                <span className="text-gray-300 text-sm group-hover:text-white transition">Select All</span>
              </label>
              {selectedItems.length > 0 && (
                <span className="text-blue-400 text-sm font-medium">({selectedItems.length} selected)</span>
              )}
            </div>
            <div className="flex gap-3">
              {selectedItems.length > 0 && (
                <>
                  <button
                    onClick={moveSelectedToCart}
                    disabled={isLoading}
                    className="px-5 py-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-medium flex items-center gap-2 hover:shadow-lg transition-all disabled:opacity-50"
                  >
                    {isLoading ? <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" /> : <FiShoppingCart size={14} />}
                    Move to Cart ({selectedItems.length})
                  </button>
                  <button
                    onClick={removeSelected}
                    className="px-5 py-2 rounded-full bg-red-500/20 text-red-400 text-sm font-medium flex items-center gap-2 hover:bg-red-500/30 transition-all"
                  >
                    <FiTrash2 size={14} /> Remove ({selectedItems.length})
                  </button>
                </>
              )}
              <button
                onClick={moveAllToCart}
                disabled={isLoading || wishlistCount === 0}
                className="px-5 py-2 rounded-full glass-effect text-white text-sm font-medium flex items-center gap-2 hover:bg-white/10 transition-all disabled:opacity-50"
              >
                <FiMove size={14} /> Move All to Cart ({wishlistCount})
              </button>
            </div>
          </div>
        )}
        
        {/* Empty State */}
        {wishlistCount === 0 ? (
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center py-20">
            <div className="w-40 h-40 mx-auto mb-6 rounded-full bg-gradient-to-r from-pink-500/20 to-purple-500/20 flex items-center justify-center animate-pulse">
              <FiHeart className="text-6xl text-pink-400" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-3">Your wishlist is empty</h2>
            <p className="text-gray-400 mb-8 max-w-md mx-auto">Save items you love to your wishlist and come back to them later.</p>
            <button onClick={() => onNavigate('shop')} className="px-8 py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold shadow-lg hover:shadow-xl transition-all">
              Start Shopping
            </button>
          </motion.div>
        ) : sortedWishlist.length === 0 ? (
          <div className="text-center py-20">
            <FiSearch className="text-6xl text-gray-500 mx-auto mb-4" />
            <p className="text-gray-400 text-lg">No items match your search</p>
            <button onClick={() => setSearchQuery('')} className="mt-4 text-blue-400 hover:underline">Clear search</button>
          </div>
        ) : (
          <div className={viewMode === 'grid' 
            ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            : "space-y-4"
          }>
            <AnimatePresence mode="wait">
              {sortedWishlist.map((product, idx) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: Math.min(idx * 0.03, 0.5), duration: 0.3 }}
                  layout
                  whileHover={{ y: -4 }}
                  className={`glass-effect rounded-2xl overflow-hidden group transition-all duration-300 ${selectedItems.includes(product.id) ? 'ring-2 ring-blue-500 shadow-lg shadow-blue-500/20' : 'hover:shadow-xl'}`}
                >
                  {viewMode === 'grid' ? (
                    // GRID VIEW
                    <div className="relative">
                      <div className="relative overflow-hidden aspect-square">
                        <img 
                          src={product.image} 
                          alt={product.name} 
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                        />
                        <div className="absolute top-3 left-3 flex gap-2 z-10">
                          {product.discount > 0 && (
                            <span className="bg-gradient-to-r from-red-500 to-orange-500 text-white text-xs px-2 py-1 rounded-full font-bold shadow-md">
                              -{product.discount}%
                            </span>
                          )}
                          {product.isNew && (
                            <span className="bg-gradient-to-r from-green-500 to-emerald-500 text-white text-xs px-2 py-1 rounded-full font-bold shadow-md">
                              NEW
                            </span>
                          )}
                        </div>
                        <button
                          onClick={() => setSelectedItems(prev => 
                            prev.includes(product.id) ? prev.filter(id => id !== product.id) : [...prev, product.id]
                          )}
                          className="absolute top-3 right-3 z-10 w-7 h-7 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center hover:bg-blue-500 transition-all"
                        >
                          <div className={`w-4 h-4 rounded border-2 transition-all ${selectedItems.includes(product.id) ? 'bg-blue-500 border-blue-500' : 'border-white'}`} />
                        </button>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                        <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                          <button className="px-3 py-1.5 rounded-lg bg-white/20 backdrop-blur-sm text-white text-xs font-medium">
                            Quick View
                          </button>
                        </div>
                      </div>
                      <div className="p-4">
                        <p className="text-xs text-blue-400 font-medium uppercase tracking-wider">{product.category}</p>
                        <h3 className="text-white font-semibold text-base mt-1 line-clamp-1 group-hover:text-blue-400 transition">{product.name}</h3>
                        {product.brand && <p className="text-gray-500 text-xs mt-0.5">{product.brand}</p>}
                        <div className="flex items-center gap-2 mt-2">
                          <span className="text-xl font-bold text-white">${product.price}</span>
                          {product.originalPrice && <span className="text-gray-400 line-through text-sm">${product.originalPrice}</span>}
                        </div>
                        <div className="flex gap-2 mt-4">
                          <button
                            onClick={() => { addToCart(product); removeFromWishlist(product.id); }}
                            className="flex-1 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-medium flex items-center justify-center gap-2 hover:shadow-lg transition-all"
                          >
                            <FiShoppingCart size={14} /> Move to Cart
                          </button>
                          <button
                            onClick={() => removeFromWishlist(product.id)}
                            className="p-2 rounded-xl glass-effect text-red-400 hover:bg-red-500/10 transition-all"
                          >
                            <FiTrash2 size={16} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    // LIST VIEW
                    <div className="flex gap-5 p-4">
                      <div className="relative flex-shrink-0">
                        <img src={product.image} className="w-28 h-28 rounded-xl object-cover" />
                        {product.discount > 0 && (
                          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold">
                            -{product.discount}%
                          </span>
                        )}
                      </div>
                      <div className="flex-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex-1">
                          <p className="text-xs text-blue-400 font-medium">{product.category}</p>
                          <h3 className="text-white font-semibold text-lg">{product.name}</h3>
                          <p className="text-gray-400 text-sm mt-0.5">{product.brand}</p>
                          <div className="flex items-center gap-2 mt-2">
                            <span className="text-xl font-bold text-white">${product.price}</span>
                            {product.originalPrice && <span className="text-gray-400 line-through text-sm">${product.originalPrice}</span>}
                          </div>
                          <div className="flex items-center gap-1 mt-1">
                            {[...Array(5)].map((_, i) => (
                              <FiHeart key={i} className={`text-xs ${i < Math.floor(product.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-500'}`} />
                            ))}
                            <span className="text-gray-400 text-xs ml-1">({product.reviews})</span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => { addToCart(product); removeFromWishlist(product.id); }}
                            className="px-5 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-medium flex items-center gap-2"
                          >
                            <FiShoppingCart size={14} /> Move to Cart
                          </button>
                          <button
                            onClick={() => removeFromWishlist(product.id)}
                            className="p-2 rounded-xl glass-effect text-red-400 hover:bg-red-500/10"
                          >
                            <FiTrash2 size={16} />
                          </button>
                          <button
                            onClick={() => setSelectedItems(prev => 
                              prev.includes(product.id) ? prev.filter(id => id !== product.id) : [...prev, product.id]
                            )}
                            className={`p-2 rounded-xl border-2 transition-all ${selectedItems.includes(product.id) ? 'border-blue-500 bg-blue-500/20' : 'border-white/20 hover:border-blue-400'}`}
                          >
                            <div className={`w-4 h-4 rounded ${selectedItems.includes(product.id) ? 'bg-blue-500' : ''}`} />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
        
        {/* Footer Note */}
        {wishlistCount > 0 && (
          <div className="mt-12 pt-6 text-center text-gray-500 text-sm flex items-center justify-center gap-4">
            <span className="flex items-center gap-1"><FiCheckCircle className="text-green-400" /> Secure</span>
            <span className="flex items-center gap-1"><FiTruck className="text-blue-400" /> Free Shipping</span>
            <span className="flex items-center gap-1"><FiShield className="text-purple-400" /> Protected</span>
            <span className="flex items-center gap-1"><FiClock className="text-orange-400" /> 24/7 Support</span>
          </div>
        )}
      </div>
    </div>
  );
};