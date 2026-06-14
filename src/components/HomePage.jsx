import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Hero } from './Hero';
import { ProductGrid } from './ProductGrid';
import { AnimatedWrapper, StaggerWrapper } from './AnimatedWrapper';
import { products } from '../data/products';
import { 
  FiArrowRight, FiTrendingUp, FiAward, FiGlobe, FiClock, FiShield, 
  FiMail, FiStar, FiZap, FiHeart, FiShoppingBag, FiTruck,
  FiChevronRight
} from 'react-icons/fi';

export const HomePage = ({ onNavigate, onQuickView }) => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [activeTab, setActiveTab] = useState('featured');
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  
  // ========== MAHSULOTLARNI FILTRLASH (XATOSIZ) ==========
  // Agar isFeatured bo'lmasa, birinchi 8 ta mahsulotni ko'rsat
  const getFeaturedProducts = () => {
    const featured = products.filter(p => p.isFeatured === true);
    if (featured.length > 0) {
      return featured.slice(0, 8);
    }
    // Agar featured bo'lmasa, birinchi 8 ta mahsulotni featured qilib ko'rsat
    return products.slice(0, 8).map(p => ({ ...p, isFeatured: true }));
  };
  
  const getNewProducts = () => {
    const newItems = products.filter(p => p.isNew === true);
    if (newItems.length > 0) {
      return newItems.slice(0, 8);
    }
    return products.slice(8, 16);
  };
  
  const getTrendingProducts = () => {
    const trending = products.filter(p => p.isTrending === true);
    if (trending.length > 0) {
      return trending.slice(0, 8);
    }
    return products.slice(16, 24);
  };
  
  const getBestsellerProducts = () => {
    const bestseller = products.filter(p => p.isBestseller === true);
    if (bestseller.length > 0) {
      return bestseller.slice(0, 8);
    }
    return products.slice(24, 32);
  };
  
  const featuredProducts = getFeaturedProducts();
  const newProducts = getNewProducts();
  const trendingProducts = getTrendingProducts();
  const bestsellerProducts = getBestsellerProducts();
  
  // Debug uchun konsolga chiqarish
  useEffect(() => {
    console.log("✅ FEATURED products:", featuredProducts.length);
    console.log("✅ NEW products:", newProducts.length);
    console.log("✅ TRENDING products:", trendingProducts.length);
    console.log("✅ BESTSELLER products:", bestsellerProducts.length);
  }, []);
  
  // Countdown timer
  useEffect(() => {
    const targetDate = new Date();
    targetDate.setHours(targetDate.getHours() + 24);
    
    const interval = setInterval(() => {
      const now = new Date();
      const difference = targetDate - now;
      
      const hours = Math.floor((difference % (86400000)) / (3600000));
      const minutes = Math.floor((difference % (3600000)) / (60000));
      const seconds = Math.floor((difference % (60000)) / 1000);
      
      setTimeLeft({ days: 0, hours, minutes, seconds });
    }, 1000);
    
    return () => clearInterval(interval);
  }, []);
  
  const benefits = [
    { icon: FiTrendingUp, title: "Best Prices", desc: "Price match guarantee on all products", color: "from-blue-500 to-cyan-500" },
    { icon: FiAward, title: "Premium Quality", desc: "Curated from top brands worldwide", color: "from-purple-500 to-pink-500" },
    { icon: FiGlobe, title: "Global Shipping", desc: "Fast delivery to 200+ countries", color: "from-green-500 to-emerald-500" },
    { icon: FiClock, title: "24/7 Support", desc: "Round the clock customer service", color: "from-orange-500 to-red-500" },
    { icon: FiShield, title: "Secure Payment", desc: "100% encrypted transactions", color: "from-indigo-500 to-purple-500" },
    { icon: FiTruck, title: "Free Returns", desc: "30-day hassle-free returns", color: "from-teal-500 to-green-500" },
  ];
  
  const categories = [
    { name: "Electronics", icon: "📱", count: products.filter(p => p.category === 'Electronics' || p.category === 'Smartphones' || p.category === 'Laptops').length, color: "from-blue-500 to-cyan-500" },
    { name: "Fashion", icon: "👕", count: products.filter(p => p.category === 'Fashion').length, color: "from-pink-500 to-rose-500" },
    { name: "Home & Living", icon: "🏠", count: products.filter(p => p.category === 'Home & Living').length, color: "from-green-500 to-emerald-500" },
    { name: "Sports", icon: "⚽", count: products.filter(p => p.category === 'Sports').length, color: "from-orange-500 to-red-500" },
    { name: "Audio", icon: "🎧", count: products.filter(p => p.category === 'Audio').length, color: "from-purple-500 to-indigo-500" },
    { name: "Gaming", icon: "🎮", count: products.filter(p => p.category === 'Gaming').length, color: "from-yellow-500 to-orange-500" },
  ];
  
  const brands = ["Apple", "Samsung", "Sony", "LG", "Dell", "HP", "Lenovo", "Microsoft", "Google", "Nike", "Adidas"];
  
  const blogPosts = [
    { title: "10 Tips for Online Shopping", date: "Dec 15, 2024", image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=300", excerpt: "Discover the best ways to save money while shopping online..." },
    { title: "Top Tech Trends 2025", date: "Dec 10, 2024", image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=300", excerpt: "From AI to quantum computing, here's what's coming..." },
    { title: "Sustainable Shopping Guide", date: "Dec 5, 2024", image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=300", excerpt: "How to shop ethically and reduce your carbon footprint..." }
  ];
  
  const getActiveProducts = () => {
    switch(activeTab) {
      case 'featured': return featuredProducts;
      case 'new': return newProducts;
      case 'trending': return trendingProducts;
      case 'bestseller': return bestsellerProducts;
      default: return featuredProducts;
    }
  };
  
  return (
    <div className="overflow-hidden">
      <Hero onNavigate={onNavigate} />
      
      {/* Flash Sale Banner */}
      <section className="py-12 bg-gradient-to-r from-red-500/20 to-orange-500/20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-red-500 to-orange-500 flex items-center justify-center animate-pulse">
                <FiZap className="text-3xl text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">Flash Sale</h3>
                <p className="text-gray-300">Up to 70% off on selected items</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="text-center">
                <div className="w-16 h-16 rounded-xl glass-effect flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">{String(timeLeft.hours).padStart(2, '0')}</span>
                </div>
                <span className="text-gray-400 text-sm">Hours</span>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 rounded-xl glass-effect flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">{String(timeLeft.minutes).padStart(2, '0')}</span>
                </div>
                <span className="text-gray-400 text-sm">Minutes</span>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 rounded-xl glass-effect flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">{String(timeLeft.seconds).padStart(2, '0')}</span>
                </div>
                <span className="text-gray-400 text-sm">Seconds</span>
              </div>
            </div>
            <button className="px-6 py-3 rounded-full bg-gradient-to-r from-red-500 to-orange-500 text-white font-semibold">
              Shop Flash Sale
            </button>
          </div>
        </div>
      </section>
      
      {/* Products Section with Tabs */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <AnimatedWrapper animation="fadeUp">
            <div className="text-center mb-12">
              <span className="text-blue-400 text-sm font-semibold uppercase tracking-wider">Our Collection</span>
              <h2 className="text-4xl md:text-5xl font-bold text-white mt-2 mb-4">
                Shop by <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Category</span>
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto">Discover products tailored to your needs</p>
            </div>
          </AnimatedWrapper>
          
          {/* Product Tabs */}
          <div className="flex justify-center gap-4 mb-12">
            {[
              { id: 'featured', label: 'Featured', icon: <FiStar /> },
              { id: 'new', label: 'New Arrivals', icon: <FiZap /> },
              { id: 'trending', label: 'Trending', icon: <FiTrendingUp /> },
              { id: 'bestseller', label: 'Bestsellers', icon: <FiAward /> }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 rounded-full flex items-center gap-2 transition-all ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                    : 'glass-effect text-gray-400 hover:text-white'
                }`}
              >
                {tab.icon} {tab.label}
              </button>
            ))}
          </div>
          
          <ProductGrid products={getActiveProducts()} onQuickView={onQuickView} />
          
          <div className="text-center mt-12">
            <button
              onClick={() => onNavigate('shop')}
              className="inline-flex items-center gap-2 px-8 py-3 rounded-full glass-effect text-white font-semibold hover:bg-white/10 transition-all group"
            >
              View All Products
              <FiArrowRight className="group-hover:translate-x-1 transition" />
            </button>
          </div>
        </div>
      </section>
      
      {/* Featured Categories */}
      <section className="py-20 relative bg-gradient-to-b from-transparent to-purple-900/20">
        <div className="container mx-auto px-4">
          <AnimatedWrapper animation="fadeUp">
            <div className="text-center mb-12">
              <span className="text-blue-400 text-sm font-semibold uppercase tracking-wider">Shop by Category</span>
              <h2 className="text-4xl md:text-5xl font-bold text-white mt-2 mb-4">
                Featured <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Categories</span>
              </h2>
            </div>
          </AnimatedWrapper>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
            {categories.map((cat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                whileHover={{ y: -5 }}
                className="glass-effect rounded-2xl p-6 text-center cursor-pointer group"
                onClick={() => onNavigate('shop')}
              >
                <div className={`w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-r ${cat.color} flex items-center justify-center group-hover:scale-110 transition`}>
                  <span className="text-3xl">{cat.icon}</span>
                </div>
                <h3 className="text-white font-semibold text-lg">{cat.name}</h3>
                <p className="text-gray-400 text-sm">{cat.count} products</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Benefits Section */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5"></div>
        <div className="container mx-auto px-4">
          <AnimatedWrapper animation="fadeUp">
            <div className="text-center mb-12">
              <span className="text-blue-400 text-sm font-semibold uppercase tracking-wider">Why Choose Us</span>
              <h2 className="text-4xl md:text-5xl font-bold text-white mt-2 mb-4">
                Benefits of <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Shopping</span> With Us
              </h2>
            </div>
          </AnimatedWrapper>
          
          <StaggerWrapper className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -10, scale: 1.02 }}
                className="glass-effect rounded-2xl p-6 text-center group"
              >
                <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r ${benefit.color} flex items-center justify-center group-hover:scale-110 transition`}>
                  <benefit.icon className="text-3xl text-white" />
                </div>
                <h3 className="text-white font-semibold text-lg mb-2">{benefit.title}</h3>
                <p className="text-gray-400 text-sm">{benefit.desc}</p>
              </motion.div>
            ))}
          </StaggerWrapper>
        </div>
      </section>
      
      {/* Brand Slider */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <AnimatedWrapper animation="fadeUp">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Trusted by <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Top Brands</span>
              </h2>
            </div>
          </AnimatedWrapper>
          
          <div className="flex overflow-hidden py-4">
            <motion.div
              animate={{ x: [0, -1000] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="flex gap-8 whitespace-nowrap"
            >
              {[...brands, ...brands].map((brand, idx) => (
                <div key={idx} className="glass-effect rounded-xl px-8 py-4 mx-2">
                  <span className="text-white font-semibold text-lg">{brand}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Blog Section */}
      <section className="py-20 relative bg-gradient-to-t from-transparent to-purple-900/20">
        <div className="container mx-auto px-4">
          <AnimatedWrapper animation="fadeUp">
            <div className="text-center mb-12">
              <span className="text-blue-400 text-sm font-semibold uppercase tracking-wider">Latest News</span>
              <h2 className="text-4xl md:text-5xl font-bold text-white mt-2 mb-4">
                From Our <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Blog</span>
              </h2>
            </div>
          </AnimatedWrapper>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blogPosts.map((post, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className="glass-effect rounded-2xl overflow-hidden group"
              >
                <img src={post.image} className="w-full h-48 object-cover group-hover:scale-110 transition duration-500" />
                <div className="p-6">
                  <div className="text-gray-400 text-sm mb-2">{post.date}</div>
                  <h3 className="text-white font-bold text-xl mb-2">{post.title}</h3>
                  <p className="text-gray-400 mb-4">{post.excerpt}</p>
                  <button className="text-blue-400 hover:text-blue-300 flex items-center gap-1 group">
                    Read More <FiChevronRight className="group-hover:translate-x-1 transition" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Newsletter Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <AnimatedWrapper animation="scale">
            <div className="glass-effect rounded-3xl p-8 md:p-12 text-center max-w-4xl mx-auto">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
                <FiMail className="text-3xl text-white" />
              </div>
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Stay <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Updated</span>
              </h3>
              <p className="text-gray-400 mb-6">Subscribe to our newsletter and get 10% off your first purchase</p>
              <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="flex-1 px-4 py-3 rounded-full glass-effect text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 border border-white/10" 
                />
                <motion.button 
                  whileHover={{ scale: 1.02 }} 
                  whileTap={{ scale: 0.98 }} 
                  className="px-6 py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold"
                >
                  Subscribe
                </motion.button>
              </div>
            </div>
          </AnimatedWrapper>
        </div>
      </section>
      
      {/* Floating Action Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 2 }}
        whileHover={{ scale: 1.1 }}
        className="fixed bottom-8 right-8 z-40 w-14 h-14 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-2xl flex items-center justify-center"
        onClick={() => onNavigate('shop')}
      >
        <FiShoppingBag className="text-2xl" />
      </motion.button>
    </div>
  );
};