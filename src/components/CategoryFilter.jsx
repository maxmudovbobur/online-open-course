import React from 'react';
import { motion } from 'framer-motion';
import { categories } from '../data/products';
import { FiX } from 'react-icons/fi';

export const CategoryFilter = ({ selectedCategory, onCategoryChange }) => {
  // Faqat kerakli kategoriyalarni ko'rsatish
  const displayCategories = [
    { id: "all", name: "All Products", icon: "🎯", count: 268 },
    { id: "Electronics", name: "Electronics", icon: "📱", count: 210 },
    { id: "Fashion", name: "Fashion", icon: "👕", count: 25 },
    { id: "Home & Living", name: "Home & Living", icon: "🏠", count: 20 },
    { id: "Sports", name: "Sports", icon: "⚽", count: 18 },
    { id: "Smartphones", name: "Smartphones", icon: "📱", count: 50 },
    { id: "Laptops", name: "Laptops", icon: "💻", count: 40 },
    { id: "Audio", name: "Audio", icon: "🎧", count: 40 },
    { id: "Wearables", name: "Wearables", icon: "⌚", count: 30 },
    { id: "Gaming", name: "Gaming", icon: "🎮", count: 30 },
    { id: "Drones", name: "Drones", icon: "🚁", count: 20 },
    { id: "Accessories", name: "Accessories", icon: "🔌", count: 40 }
  ];

  return (
    <div className="mb-8">
      <div className="flex flex-wrap gap-3 justify-center">
        {displayCategories.map((category, index) => (
          <motion.button
            key={category.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.03 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onCategoryChange(category.id)}
            className={`px-4 py-2 rounded-full font-medium transition-all duration-300 flex items-center gap-2 text-sm ${
              selectedCategory === category.id
                ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                : 'glass-effect text-gray-300 hover:text-white hover:bg-white/10'
            }`}
          >
            <span className="text-lg">{category.icon}</span>
            <span>{category.name}</span>
            <span className={`text-xs px-1.5 py-0.5 rounded-full ${selectedCategory === category.id ? 'bg-white/20' : 'bg-white/10'}`}>
              {category.count}
            </span>
          </motion.button>
        ))}
      </div>
      
      {selectedCategory !== 'all' && (
        <div className="flex justify-center mt-4">
          <button
            onClick={() => onCategoryChange('all')}
            className="flex items-center gap-1 text-sm text-gray-400 hover:text-white transition"
          >
            <FiX size={14} /> Clear filter
          </button>
        </div>
      )}
    </div>
  );
};