import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ProductCard } from './ProductCard';
import { ProductModal } from './ProductModal';
import { LoadingSpinner } from './LoadingSpinner';
import { 
  FiGrid, FiList, FiFilter, FiChevronDown, FiChevronUp,
  FiX, FiSliders, FiArrowUp, FiTrendingUp, FiClock,
  FiDollarSign, FiStar, FiZap, FiCheck, FiHeart, FiShoppingCart
} from 'react-icons/fi';

export const ProductGrid = ({ 
  products, 
  isLoading = false, 
  initialViewMode = 'grid',
  enableInfiniteScroll = true,
  itemsPerPage = 12,
  showFilters = true,
  onSortChange,
  onFilterChange
}) => {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [viewMode, setViewMode] = useState(initialViewMode);
  const [sortBy, setSortBy] = useState('featured');
  const [showSortMenu, setShowSortMenu] = useState(false);
  const [showFilterSidebar, setShowFilterSidebar] = useState(false);
  const [visibleCount, setVisibleCount] = useState(itemsPerPage);
  const [loadingMore, setLoadingMore] = useState(false);
  const [priceRange, setPriceRange] = useState({ min: 0, max: 5000 });
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedRatings, setSelectedRatings] = useState([]);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [onSaleOnly, setOnSaleOnly] = useState(false);
  const [priceRangeValue, setPriceRangeValue] = useState(5000);
  
  const loadMoreRef = useRef(null);
  const observerRef = useRef(null);
  
  // Get unique categories from products
  const categories = [...new Set(products.map(p => p.category))];
  
  // Sort options
  const sortOptions = [
    { value: 'featured', label: 'Featured', icon: <FiStar size={14} /> },
    { value: 'newest', label: 'Newest First', icon: <FiZap size={14} /> },
    { value: 'price_asc', label: 'Price: Low to High', icon: <FiDollarSign size={14} /> },
    { value: 'price_desc', label: 'Price: High to Low', icon: <FiDollarSign size={14} /> },
    { value: 'rating', label: 'Top Rated', icon: <FiStar size={14} /> },
    { value: 'popular', label: 'Most Popular', icon: <FiTrendingUp size={14} /> },
  ];
  
  // Filter products
  const filteredProducts = products.filter(product => {
    // Category filter
    if (selectedCategories.length > 0 && !selectedCategories.includes(product.category)) return false;
    
    // Price filter
    if (product.price < priceRange.min || product.price > priceRange.max) return false;
    
    // Rating filter
    if (selectedRatings.length > 0) {
      const matchesRating = selectedRatings.some(r => Math.floor(product.rating) >= r);
      if (!matchesRating) return false;
    }
    
    // Stock filter
    if (inStockOnly && product.stock <= 0) return false;
    
    // Sale filter
    if (onSaleOnly && (!product.discount || product.discount <= 0)) return false;
    
    return true;
  });
  
  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch(sortBy) {
      case 'price_asc': return a.price - b.price;
      case 'price_desc': return b.price - a.price;
      case 'rating': return b.rating - a.rating;
      case 'newest': return new Date(b.createdAt) - new Date(a.createdAt);
      case 'popular': return b.reviews - a.reviews;
      default: return 0;
    }
  });
  
  // Pagination
  const displayedProducts = enableInfiniteScroll 
    ? sortedProducts.slice(0, visibleCount)
    : sortedProducts;
  
  const hasMore = enableInfiniteScroll && visibleCount < sortedProducts.length;
  
  // Infinite scroll observer
  const lastElementRef = useCallback(node => {
    if (isLoading || loadingMore) return;
    if (observerRef.current) observerRef.current.disconnect();
    
    observerRef.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && hasMore) {
        setLoadingMore(true);
        setTimeout(() => {
          setVisibleCount(prev => Math.min(prev + itemsPerPage, sortedProducts.length));
          setLoadingMore(false);
        }, 800);
      }
    }, { threshold: 0.1 });
    
    if (node) observerRef.current.observe(node);
  }, [isLoading, loadingMore, hasMore, itemsPerPage, sortedProducts.length]);
  
  // Reset pagination when filters change
  useEffect(() => {
    setVisibleCount(itemsPerPage);
  }, [sortBy, selectedCategories, priceRange, selectedRatings, inStockOnly, onSaleOnly, itemsPerPage]);
  
  const handleSortChange = (value) => {
    setSortBy(value);
    setShowSortMenu(false);
    if (onSortChange) onSortChange(value);
  };
  
  const handleCategoryToggle = (category) => {
    setSelectedCategories(prev =>
      prev.includes(category) ? prev.filter(c => c !== category) : [...prev, category]
    );
  };
  
  const handleRatingToggle = (rating) => {
    setSelectedRatings(prev =>
      prev.includes(rating) ? prev.filter(r => r !== rating) : [...prev, rating]
    );
  };
  
  const clearAllFilters = () => {
    setSelectedCategories([]);
    setSelectedRatings([]);
    setPriceRange({ min: 0, max: 5000 });
    setPriceRangeValue(5000);
    setInStockOnly(false);
    setOnSaleOnly(false);
  };
  
  const activeFilterCount = selectedCategories.length + selectedRatings.length + (inStockOnly ? 1 : 0) + (onSaleOnly ? 1 : 0);
  
  if (isLoading) {
    return <LoadingSpinner variant="skeleton" count={itemsPerPage} />;
  }
  
  return (
    <div className="relative">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6">
        <div className="flex items-center gap-3 w-full sm:w-auto">
          {/* View Toggle */}
          <div className="flex gap-1 glass-effect rounded-xl p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg transition-all ${
                viewMode === 'grid' ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-md' : 'text-gray-400 hover:text-white'
              }`}
              title="Grid View"
            >
              <FiGrid size={18} />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg transition-all ${
                viewMode === 'list' ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-md' : 'text-gray-400 hover:text-white'
              }`}
              title="List View"
            >
              <FiList size={18} />
            </button>
          </div>
          
          {/* Filter Button (mobile) */}
          {showFilters && (
            <button
              onClick={() => setShowFilterSidebar(true)}
              className="lg:hidden flex items-center gap-2 px-4 py-2 rounded-xl glass-effect text-white relative hover:bg-white/10 transition"
            >
              <FiFilter size={16} />
              Filters
              {activeFilterCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-red-500 to-orange-500 rounded-full text-[10px] flex items-center justify-center text-white font-bold shadow-md">
                  {activeFilterCount}
                </span>
              )}
            </button>
          )}
          
          {/* Results count */}
          <p className="text-gray-400 text-sm hidden sm:block">
            Showing <span className="text-white font-semibold">{displayedProducts.length}</span> of{' '}
            <span className="text-white font-semibold">{sortedProducts.length}</span> products
          </p>
        </div>
        
        {/* Sort Dropdown */}
        <div className="relative w-full sm:w-auto">
          <button
            onClick={() => setShowSortMenu(!showSortMenu)}
            className="flex items-center justify-between gap-2 px-4 py-2 rounded-xl glass-effect text-white w-full sm:w-56 hover:bg-white/10 transition"
          >
            <span className="flex items-center gap-2">
              {sortOptions.find(o => o.value === sortBy)?.icon}
              <span>Sort by: </span>
              <span className="text-blue-400 font-medium">{sortOptions.find(o => o.value === sortBy)?.label}</span>
            </span>
            <motion.div animate={{ rotate: showSortMenu ? 180 : 0 }} transition={{ duration: 0.2 }}>
              <FiChevronDown size={16} />
            </motion.div>
          </button>
          
          <AnimatePresence>
            {showSortMenu && (
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="absolute top-full right-0 mt-2 w-56 glass-effect rounded-xl overflow-hidden z-20 shadow-2xl border border-white/10"
              >
                {sortOptions.map(option => (
                  <button
                    key={option.value}
                    onClick={() => handleSortChange(option.value)}
                    className={`w-full px-4 py-3 text-left flex items-center gap-3 transition ${
                      sortBy === option.value
                        ? 'bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-blue-400 border-l-2 border-blue-500'
                        : 'text-gray-400 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <span className="text-lg">{option.icon}</span>
                    <span className="flex-1">{option.label}</span>
                    {sortBy === option.value && <FiCheck className="text-green-400" size={16} />}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      
      {/* Main Content */}
      <div className="flex gap-6">
        {/* Filter Sidebar (desktop) */}
        {showFilters && (
          <div className="hidden lg:block w-72 flex-shrink-0">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass-effect rounded-2xl p-5 sticky top-24"
            >
              <div className="flex justify-between items-center mb-5 pb-3 border-b border-white/10">
                <h3 className="text-white font-semibold text-lg flex items-center gap-2">
                  <FiSliders size={18} className="text-blue-400" /> Filters
                </h3>
                {activeFilterCount > 0 && (
                  <button 
                    onClick={clearAllFilters} 
                    className="text-xs text-blue-400 hover:text-blue-300 transition flex items-center gap-1"
                  >
                    <FiX size={12} /> Clear all ({activeFilterCount})
                  </button>
                )}
              </div>
              
              {/* Categories */}
              <div className="mb-6">
                <h4 className="text-gray-300 text-sm font-semibold mb-3 flex items-center gap-2">
                  <span>📁</span> Categories
                </h4>
                <div className="space-y-2 max-h-48 overflow-y-auto pr-2 custom-scrollbar">
                  {categories.map(cat => (
                    <label key={cat} className="flex items-center gap-2 cursor-pointer group hover:bg-white/5 p-1 rounded-lg transition">
                      <input
                        type="checkbox"
                        checked={selectedCategories.includes(cat)}
                        onChange={() => handleCategoryToggle(cat)}
                        className="w-4 h-4 rounded accent-blue-500 cursor-pointer"
                      />
                      <span className="text-gray-400 text-sm group-hover:text-white transition flex-1">{cat}</span>
                      <span className="text-gray-600 text-xs">{products.filter(p => p.category === cat).length}</span>
                    </label>
                  ))}
                </div>
              </div>
              
              {/* Price Range */}
              <div className="mb-6">
                <h4 className="text-gray-300 text-sm font-semibold mb-3 flex items-center gap-2">
                  <span>💰</span> Price Range
                </h4>
                <div className="space-y-3">
                  <input
                    type="range"
                    min="0"
                    max="5000"
                    step="50"
                    value={priceRangeValue}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setPriceRangeValue(val);
                      setPriceRange({ ...priceRange, max: val });
                    }}
                    className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-blue-500"
                  />
                  <div className="flex gap-3">
                    <div className="flex-1">
                      <label className="text-gray-500 text-xs">Min</label>
                      <input
                        type="number"
                        value={priceRange.min}
                        onChange={(e) => setPriceRange({ ...priceRange, min: Number(e.target.value) })}
                        className="w-full px-3 py-2 rounded-lg glass-effect text-white text-sm focus:outline-none focus:border-blue-500 border border-white/10"
                      />
                    </div>
                    <div className="flex-1">
                      <label className="text-gray-500 text-xs">Max</label>
                      <input
                        type="number"
                        value={priceRange.max}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          setPriceRangeValue(val);
                          setPriceRange({ ...priceRange, max: val });
                        }}
                        className="w-full px-3 py-2 rounded-lg glass-effect text-white text-sm focus:outline-none focus:border-blue-500 border border-white/10"
                      />
                    </div>
                  </div>
                  <div className="text-center text-gray-500 text-xs">
                    Selected: ${priceRange.min} - ${priceRange.max}
                  </div>
                </div>
              </div>
              
              {/* Rating */}
              <div className="mb-6">
                <h4 className="text-gray-300 text-sm font-semibold mb-3 flex items-center gap-2">
                  <span>⭐</span> Rating
                </h4>
                <div className="space-y-2">
                  {[4, 3, 2, 1].map(rating => (
                    <label key={rating} className="flex items-center gap-2 cursor-pointer group hover:bg-white/5 p-1 rounded-lg transition">
                      <input
                        type="checkbox"
                        checked={selectedRatings.includes(rating)}
                        onChange={() => handleRatingToggle(rating)}
                        className="w-4 h-4 rounded accent-blue-500 cursor-pointer"
                      />
                      <div className="flex items-center gap-1 flex-1">
                        {[...Array(5)].map((_, i) => (
                          <FiStar
                            key={i}
                            className={`text-sm ${i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-500'}`}
                          />
                        ))}
                        <span className="text-gray-400 text-sm ml-2">& up</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
              
              {/* Status */}
              <div className="mb-6">
                <h4 className="text-gray-300 text-sm font-semibold mb-3 flex items-center gap-2">
                  <span>📦</span> Status
                </h4>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer group hover:bg-white/5 p-1 rounded-lg transition">
                    <input
                      type="checkbox"
                      checked={inStockOnly}
                      onChange={(e) => setInStockOnly(e.target.checked)}
                      className="w-4 h-4 rounded accent-blue-500 cursor-pointer"
                    />
                    <span className="text-gray-400 text-sm group-hover:text-white transition flex-1">In Stock Only</span>
                    <span className="text-green-400 text-xs">✓ Available</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer group hover:bg-white/5 p-1 rounded-lg transition">
                    <input
                      type="checkbox"
                      checked={onSaleOnly}
                      onChange={(e) => setOnSaleOnly(e.target.checked)}
                      className="w-4 h-4 rounded accent-blue-500 cursor-pointer"
                    />
                    <span className="text-gray-400 text-sm group-hover:text-white transition flex-1">On Sale Only</span>
                    <span className="text-red-400 text-xs">🔥 Discounted</span>
                  </label>
                </div>
              </div>
              
              {/* Active Filters Summary */}
              {activeFilterCount > 0 && (
                <div className="mt-4 pt-4 border-t border-white/10">
                  <div className="flex flex-wrap gap-2">
                    {selectedCategories.map(cat => (
                      <span key={cat} className="text-xs px-2 py-1 rounded-full bg-blue-500/20 text-blue-400 flex items-center gap-1">
                        {cat} <button onClick={() => handleCategoryToggle(cat)}><FiX size={10} /></button>
                      </span>
                    ))}
                    {selectedRatings.map(r => (
                      <span key={r} className="text-xs px-2 py-1 rounded-full bg-yellow-500/20 text-yellow-400 flex items-center gap-1">
                        {r}+ Stars <button onClick={() => handleRatingToggle(r)}><FiX size={10} /></button>
                      </span>
                    ))}
                    {inStockOnly && (
                      <span className="text-xs px-2 py-1 rounded-full bg-green-500/20 text-green-400 flex items-center gap-1">
                        In Stock <button onClick={() => setInStockOnly(false)}><FiX size={10} /></button>
                      </span>
                    )}
                    {onSaleOnly && (
                      <span className="text-xs px-2 py-1 rounded-full bg-red-500/20 text-red-400 flex items-center gap-1">
                        On Sale <button onClick={() => setOnSaleOnly(false)}><FiX size={10} /></button>
                      </span>
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
        
        {/* Products Grid/List */}
        <div className="flex-1">
          {displayedProducts.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-20"
            >
              <div className="glass-effect rounded-2xl p-12 max-w-md mx-auto">
                <div className="text-6xl mb-4">🔍</div>
                <p className="text-gray-300 text-lg mb-2">No products found</p>
                <p className="text-gray-500 text-sm">Try adjusting your filters or search query</p>
                <button
                  onClick={clearAllFilters}
                  className="mt-6 px-6 py-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-medium hover:shadow-lg transition"
                >
                  Clear all filters
                </button>
              </div>
            </motion.div>
          ) : (
            <>
              <motion.div 
                key={viewMode}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className={viewMode === 'grid' 
                  ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                  : "space-y-4"
                }
              >
                <AnimatePresence mode="wait">
                  {displayedProducts.map((product, index) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -30 }}
                      transition={{ delay: Math.min(index * 0.02, 0.5), duration: 0.3 }}
                    >
                      <ProductCard product={product} onQuickView={setSelectedProduct} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
              
              {/* Load More / Infinite Scroll Trigger */}
              {enableInfiniteScroll && hasMore && (
                <div ref={lastElementRef} className="flex justify-center py-8">
                  {loadingMore ? (
                    <div className="flex items-center gap-3 text-gray-400">
                      <div className="w-5 h-5 border-2 border-blue-500/20 border-t-blue-500 rounded-full animate-spin" />
                      <span>Loading more products...</span>
                    </div>
                  ) : (
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setVisibleCount(prev => prev + itemsPerPage)}
                      className="px-8 py-3 rounded-full glass-effect text-white font-medium hover:bg-white/10 transition flex items-center gap-2"
                    >
                      Load More ({sortedProducts.length - visibleCount} left)
                      <FiChevronDown size={16} />
                    </motion.button>
                  )}
                </div>
              )}
              
              {/* Back to Top Button */}
              {displayedProducts.length > 12 && (
                <motion.button
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1 }}
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="fixed bottom-8 right-8 z-50 w-12 h-12 rounded-full glass-effect text-white flex items-center justify-center hover:bg-white/10 transition shadow-2xl group"
                >
                  <FiArrowUp size={20} className="group-hover:-translate-y-1 transition" />
                </motion.button>
              )}
            </>
          )}
        </div>
      </div>
      
      {/* Mobile Filter Sidebar */}
      <AnimatePresence>
        {showFilterSidebar && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowFilterSidebar(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 lg:hidden"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25 }}
              className="fixed left-0 top-0 bottom-0 w-80 glass-effect z-50 p-5 overflow-y-auto shadow-2xl"
            >
              <div className="flex justify-between items-center mb-5 pb-3 border-b border-white/10">
                <h3 className="text-white font-semibold text-lg flex items-center gap-2">
                  <FiSliders size={18} /> Filters
                </h3>
                <button onClick={() => setShowFilterSidebar(false)} className="p-2 rounded-full hover:bg-white/10 transition">
                  <FiX className="text-white" size={20} />
                </button>
              </div>
              
              {/* Categories - mobile */}
              <div className="mb-6">
                <h4 className="text-gray-300 text-sm font-semibold mb-3">Categories</h4>
                <div className="space-y-2">
                  {categories.map(cat => (
                    <label key={cat} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedCategories.includes(cat)}
                        onChange={() => handleCategoryToggle(cat)}
                        className="w-4 h-4 rounded accent-blue-500"
                      />
                      <span className="text-gray-400 text-sm">{cat}</span>
                    </label>
                  ))}
                </div>
              </div>
              
              {/* Price Range - mobile */}
              <div className="mb-6">
                <h4 className="text-gray-300 text-sm font-semibold mb-3">Price Range</h4>
                <div className="flex gap-2">
                  <input
                    type="number"
                    placeholder="Min"
                    value={priceRange.min}
                    onChange={(e) => setPriceRange({ ...priceRange, min: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-lg glass-effect text-white text-sm"
                  />
                  <span className="text-gray-400">-</span>
                  <input
                    type="number"
                    placeholder="Max"
                    value={priceRange.max}
                    onChange={(e) => setPriceRange({ ...priceRange, max: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-lg glass-effect text-white text-sm"
                  />
                </div>
              </div>
              
              {/* Rating - mobile */}
              <div className="mb-6">
                <h4 className="text-gray-300 text-sm font-semibold mb-3">Rating</h4>
                <div className="space-y-2">
                  {[4, 3, 2, 1].map(rating => (
                    <label key={rating} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedRatings.includes(rating)}
                        onChange={() => handleRatingToggle(rating)}
                        className="w-4 h-4 rounded accent-blue-500"
                      />
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <FiStar key={i} className={`text-sm ${i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-500'}`} />
                        ))}
                        <span className="text-gray-400 text-sm ml-1">& up</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
              
              {/* Status - mobile */}
              <div className="mb-6">
                <h4 className="text-gray-300 text-sm font-semibold mb-3">Status</h4>
                <label className="flex items-center gap-2 cursor-pointer mb-2">
                  <input
                    type="checkbox"
                    checked={inStockOnly}
                    onChange={(e) => setInStockOnly(e.target.checked)}
                    className="w-4 h-4 rounded accent-blue-500"
                  />
                  <span className="text-gray-400 text-sm">In Stock Only</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={onSaleOnly}
                    onChange={(e) => setOnSaleOnly(e.target.checked)}
                    className="w-4 h-4 rounded accent-blue-500"
                  />
                  <span className="text-gray-400 text-sm">On Sale Only</span>
                </label>
              </div>
              
              <div className="flex gap-3 mt-6 pt-4 border-t border-white/10">
                <button
                  onClick={clearAllFilters}
                  className="flex-1 py-3 rounded-xl glass-effect text-white font-medium hover:bg-white/10 transition"
                >
                  Clear All
                </button>
                <button
                  onClick={() => setShowFilterSidebar(false)}
                  className="flex-1 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold"
                >
                  Apply Filters
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
      
      {/* Product Modal */}
      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </div>
  );
};