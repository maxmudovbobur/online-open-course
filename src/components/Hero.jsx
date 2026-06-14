import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiArrowRight, FiTrendingUp, FiTruck, FiShield, FiHeadphones, 
  FiStar, FiZap, FiGlobe, FiCpu, FiAward, FiPlay, FiPause,
  FiChevronLeft, FiChevronRight, FiShoppingBag, FiGift
} from 'react-icons/fi';

export const Hero = ({ onNavigate }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [currentProduct, setCurrentProduct] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [typedText, setTypedText] = useState('');
  const heroRef = useRef(null);
  
  const products = [
    { id: 1, name: "iPhone 15 Pro", image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600", price: "$999", tag: "Just Released", color: "from-blue-500 to-cyan-500" },
    { id: 2, name: "MacBook Pro M3", image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600", price: "$1999", tag: "Bestseller", color: "from-purple-500 to-pink-500" },
    { id: 3, name: "Sony WH-1000XM5", image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=600", price: "$349", tag: "Limited Edition", color: "from-green-500 to-emerald-500" },
    { id: 4, name: "Apple Watch Ultra", image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600", price: "$799", tag: "Trending", color: "from-orange-500 to-red-500" },
  ];
  
  const typingWords = ["Quality", "Speed", "Trust", "Innovation", "Global"];
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  
  // Typing animation
  useEffect(() => {
    const currentWord = typingWords[wordIndex];
    let timer;
    
    if (isDeleting) {
      timer = setTimeout(() => {
        setTypedText(currentWord.substring(0, typedText.length - 1));
        if (typedText.length === 0) {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % typingWords.length);
        }
      }, 50);
    } else {
      timer = setTimeout(() => {
        setTypedText(currentWord.substring(0, typedText.length + 1));
        if (typedText.length === currentWord.length) {
          setTimeout(() => setIsDeleting(true), 1500);
        }
      }, 100);
    }
    
    return () => clearTimeout(timer);
  }, [typedText, isDeleting, wordIndex]);
  
  // Auto rotate products
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setCurrentProduct((prev) => (prev + 1) % products.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [isPlaying, products.length]);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (heroRef.current) observer.observe(heroRef.current);
    
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      observer.disconnect();
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const features = [
    { icon: FiGlobe, text: "Global Shipping", subtext: "200+ countries", color: "from-blue-500 to-cyan-500" },
    { icon: FiCpu, text: "AI Powered", subtext: "Smart recommendations", color: "from-purple-500 to-pink-500" },
    { icon: FiAward, text: "Premium Quality", subtext: "Certified products", color: "from-yellow-500 to-orange-500" },
    { icon: FiTruck, text: "Free Shipping", subtext: "On orders over $99", color: "from-green-500 to-emerald-500" },
    { icon: FiShield, text: "Secure Payment", subtext: "100% protected", color: "from-red-500 to-pink-500" },
    { icon: FiHeadphones, text: "24/7 Support", subtext: "Always here", color: "from-indigo-500 to-purple-500" },
  ];

  const stats = [
    { value: "1M+", label: "Customers", icon: "👥", delay: 0 },
    { value: "500+", label: "Products", icon: "📦", delay: 0.1 },
    { value: "200+", label: "Countries", icon: "🌍", delay: 0.2 },
    { value: "50K+", label: "Reviews", icon: "⭐", delay: 0.3 },
    { value: "24/7", label: "Support", icon: "🎧", delay: 0.4 },
    { value: "100%", label: "Secure", icon: "🔒", delay: 0.5 },
  ];

  return (
    <section ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Video Background (optional) */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/50 via-purple-900/50 to-pink-900/50 z-10"></div>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1920')] bg-cover bg-center opacity-20"></div>
      </div>
      
      {/* Animated Background Shapes */}
      <div 
        className="absolute inset-0 opacity-40"
        style={{
          transform: `translate(${mousePosition.x / 100}px, ${mousePosition.y / 100}px)`,
          transition: 'transform 0.1s ease-out'
        }}
      >
        <div className="absolute top-20 left-10 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl opacity-30 animate-float"></div>
        <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-purple-500 rounded-full filter blur-3xl opacity-30 animate-float-slow"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-full filter blur-3xl animate-pulse"></div>
        
        {/* Floating particles */}
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${3 + Math.random() * 5}s infinite`,
              animationDelay: `${Math.random() * 5}s`
            }}
          />
        ))}
      </div>

      <div className="relative container mx-auto px-4 py-20 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            {/* Animated Badge */}
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full animated-border mb-6 bg-black/50 backdrop-blur-sm"
            >
              <FiZap className="text-yellow-400 animate-pulse" />
              <span className="text-sm font-semibold bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
                🚀 WORLD'S LARGEST MARKETPLACE
              </span>
            </motion.div>

            {/* Main Heading with Typing Animation */}
            <motion.h1 className="text-6xl md:text-8xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Global
              </span>
              <br />
              <span className="text-white">Shopping</span>
              <br />
              <div className="flex items-center gap-3 flex-wrap">
                <span className="text-white">with</span>
                <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent typing-cursor">
                  {typedText}
                </span>
              </div>
            </motion.h1>

            <motion.p className="text-gray-300 text-xl mb-8 leading-relaxed">
              Join <span className="text-blue-400 font-bold">1 million+</span> happy customers worldwide. 
              Experience the future of e-commerce with AI-powered recommendations, 
              instant checkout, and global shipping to <span className="text-purple-400">200+ countries</span>.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div className="flex flex-wrap gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onNavigate('shop')}
                className="group relative px-10 py-5 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold text-xl overflow-hidden shadow-2xl"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Start Shopping Now
                  <FiArrowRight className="group-hover:translate-x-2 transition" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-700 opacity-0 group-hover:opacity-100 transition"></div>
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 rounded-full glass-effect text-white font-bold text-xl border border-white/20 hover:bg-white/10 transition"
              >
                Watch Demo <FiPlay className="inline ml-2" />
              </motion.button>
            </motion.div>

            {/* Stats Grid */}
            <motion.div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mt-16">
              {stats.map((stat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isVisible ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: stat.delay }}
                  whileHover={{ y: -5, scale: 1.05 }}
                  className="glass-effect rounded-2xl p-4 text-center cursor-pointer"
                >
                  <div className="text-3xl mb-2">{stat.icon}</div>
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                  <div className="text-gray-400 text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>

            {/* Features */}
            <motion.div className="flex flex-wrap gap-3 mt-8">
              {features.map((feature, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.5 + idx * 0.05 }}
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center gap-2 glass-effect rounded-full px-4 py-2 cursor-pointer group"
                >
                  <div className={`w-6 h-6 rounded-full bg-gradient-to-r ${feature.color} flex items-center justify-center`}>
                    <feature.icon className="text-white text-xs" />
                  </div>
                  <span className="text-white text-sm group-hover:text-blue-400 transition">{feature.text}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Content - 3D Product Carousel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5, rotateY: 90 }}
            animate={isVisible ? { opacity: 1, scale: 1, rotateY: 0 } : {}}
            transition={{ duration: 1, type: "spring" }}
            className="relative"
          >
            <div className="relative perspective-1000">
              {/* Product Carousel */}
              <div className="relative">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentProduct}
                    initial={{ opacity: 0, x: 100, rotateY: 30 }}
                    animate={{ opacity: 1, x: 0, rotateY: 0 }}
                    exit={{ opacity: 0, x: -100, rotateY: -30 }}
                    transition={{ duration: 0.5 }}
                    className="relative z-10"
                    style={{
                      transformStyle: 'preserve-3d',
                      transform: `rotateY(${mousePosition.x / 50}deg) rotateX(${-mousePosition.y / 50}deg)`
                    }}
                  >
                    <div className="absolute -inset-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full filter blur-3xl opacity-40 animate-pulse"></div>
                    <img 
                      src={products[currentProduct].image} 
                      alt={products[currentProduct].name}
                      className="relative rounded-3xl shadow-2xl w-full max-w-md mx-auto"
                    />
                    
                    {/* Product Tag */}
                    <div className={`absolute -top-5 -right-5 glass-effect rounded-full px-4 py-2 shadow-2xl bg-gradient-to-r ${products[currentProduct].color}`}>
                      <span className="text-white text-sm font-bold">{products[currentProduct].tag}</span>
                    </div>
                    
                    {/* Product Info Badge */}
                    <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 glass-effect rounded-full px-6 py-3 shadow-2xl w-max">
                      <div className="text-white font-bold text-lg">{products[currentProduct].name}</div>
                      <div className="text-blue-400 text-center">{products[currentProduct].price}</div>
                    </div>
                  </motion.div>
                </AnimatePresence>
                
                {/* Carousel Navigation */}
                <div className="absolute top-1/2 -left-4 -translate-y-1/2 flex gap-2">
                  <button
                    onClick={() => setCurrentProduct((prev) => (prev - 1 + products.length) % products.length)}
                    className="w-10 h-10 rounded-full glass-effect flex items-center justify-center hover:bg-white/20 transition"
                  >
                    <FiChevronLeft className="text-white" />
                  </button>
                </div>
                <div className="absolute top-1/2 -right-4 -translate-y-1/2">
                  <button
                    onClick={() => setCurrentProduct((prev) => (prev + 1) % products.length)}
                    className="w-10 h-10 rounded-full glass-effect flex items-center justify-center hover:bg-white/20 transition"
                  >
                    <FiChevronRight className="text-white" />
                  </button>
                </div>
              </div>
              
              {/* Play/Pause Button */}
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="absolute bottom-20 right-0 w-10 h-10 rounded-full glass-effect flex items-center justify-center hover:bg-white/20 transition"
              >
                {isPlaying ? <FiPause className="text-white" /> : <FiPlay className="text-white" />}
              </button>
              
              {/* Dots Indicator */}
              <div className="flex justify-center gap-2 mt-6">
                {products.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentProduct(idx)}
                    className={`transition-all ${
                      currentProduct === idx 
                        ? 'w-8 h-2 bg-blue-500 rounded-full' 
                        : 'w-2 h-2 bg-white/30 rounded-full hover:bg-white/50'
                    }`}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 cursor-pointer"
        onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-gray-400 text-xs">Scroll to explore</span>
          <div className="w-8 h-14 rounded-full border-2 border-white/30 flex justify-center">
            <motion.div
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-3 bg-white/50 rounded-full mt-2"
            />
          </div>
        </div>
      </motion.div>

      {/* Floating Discount Badge */}
      <motion.div
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 1, type: "spring" }}
        className="fixed right-4 bottom-20 z-20 hidden lg:block"
      >
        <div className="glass-effect rounded-2xl p-3 text-center animate-pulse">
          <div className="text-2xl">🔥</div>
          <div className="text-white font-bold text-sm">-25% OFF</div>
          <div className="text-gray-400 text-xs">Limited Time</div>
        </div>
      </motion.div>
    </section>
  );
};