import React, { useState, useEffect } from 'react';
import { ProductGrid } from './ProductGrid';
import { CategoryFilter } from './CategoryFilter';
import { products, getProductsByCategory } from '../data/products';
import { FiArrowLeft, FiSearch } from 'react-icons/fi';

export const ShopPage = ({ onNavigate, onQuickView }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredProducts, setFilteredProducts] = useState(products);

  // Header.jsx dan kelgan kategoriyani o'qish
  useEffect(() => {
    const savedCategory = localStorage.getItem('selectedCategory');
    const savedSubcategory = localStorage.getItem('selectedSubcategory');
    const savedSearch = localStorage.getItem('searchQuery');
    
    console.log("Kategoriya:", savedCategory);
    console.log("Subkategoriya:", savedSubcategory);
    
    if (savedCategory) {
      setSelectedCategory(savedCategory);
      
      let filtered = [];
      
      // MEGA MENU KATEGORIYALARI BO'YICHA FILTER (yangilangan)
      if (savedCategory === 'Electronics') {
        filtered = products.filter(p => 
          p.category === 'Smartphones' || p.category === 'Laptops' || 
          p.category === 'Audio' || p.category === 'Wearables' ||
          p.category === 'Gaming' || p.category === 'Drones' || 
          p.category === 'Accessories'
        );
      } 
      else if (savedCategory === 'Fashion') {
        filtered = products.filter(p => p.category === 'Fashion');
      }
      else if (savedCategory === 'Home & Living') {
        filtered = products.filter(p => p.category === 'Home & Living');
      }
      else if (savedCategory === 'Sports') {
        filtered = products.filter(p => p.category === 'Sports');
      }
      // ODDIY KATEGORIYA (Smartphones, Laptops, Audio, Wearables, Gaming, Drones, Accessories)
      else if (savedCategory !== 'all') {
        filtered = products.filter(p => p.category === savedCategory);
      }
      else {
        filtered = products;
      }
      
      // SUBKATEGORIYA BO'YICHA FILTER
      if (savedSubcategory && savedSubcategory !== 'all') {
        filtered = filtered.filter(p => 
          p.name.toLowerCase().includes(savedSubcategory.toLowerCase()) ||
          p.category.toLowerCase().includes(savedSubcategory.toLowerCase())
        );
      }
      
      setFilteredProducts(filtered);
      
      // LocalStorage ni tozalash
      localStorage.removeItem('selectedCategory');
      localStorage.removeItem('selectedSubcategory');
    } 
    else if (savedSearch) {
      setSearchQuery(savedSearch);
      const searched = products.filter(p => 
        p.name.toLowerCase().includes(savedSearch.toLowerCase()) ||
        p.category.toLowerCase().includes(savedSearch.toLowerCase())
      );
      setFilteredProducts(searched);
      localStorage.removeItem('searchQuery');
    }
    else {
      setFilteredProducts(products);
    }
  }, []);

  // Kategoriya o'zgarganda filter qilish
  useEffect(() => {
    if (selectedCategory === 'all') {
      setFilteredProducts(products);
    } else {
      // getProductsByCategory funksiyasidan foydalanish
      const filtered = getProductsByCategory(selectedCategory);
      setFilteredProducts(filtered);
    }
  }, [selectedCategory]);

  // Qidiruv bo'yicha filter
  useEffect(() => {
    if (searchQuery === '') {
      if (selectedCategory === 'all') {
        setFilteredProducts(products);
      } else {
        setFilteredProducts(getProductsByCategory(selectedCategory));
      }
    } else {
      let filtered = products;
      if (selectedCategory !== 'all') {
        filtered = getProductsByCategory(selectedCategory);
      }
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (p.brand && p.brand.toLowerCase().includes(searchQuery.toLowerCase()))
      );
      setFilteredProducts(filtered);
    }
  }, [searchQuery, selectedCategory]);

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="container mx-auto px-4">
        {/* Back Button */}
        <button onClick={() => onNavigate('home')} className="mb-6 flex items-center gap-2 text-gray-400 hover:text-white">
          <FiArrowLeft /> Back to Home
        </button>

        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Our <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Products</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Explore our wide range of high-quality products at the best prices
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-md mx-auto mb-8">
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full px-4 py-3 pl-11 rounded-full glass-effect text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 border border-white/10"
            />
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Category Filter */}
        <CategoryFilter selectedCategory={selectedCategory} onCategoryChange={setSelectedCategory} />

        {/* Results Count */}
        <div className="text-center mb-6">
          <p className="text-gray-400">{filteredProducts.length} products found</p>
        </div>

        {/* Product Grid */}
        <ProductGrid products={filteredProducts} onQuickView={onQuickView} />
      </div>
    </div>
  );
};