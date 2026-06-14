import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FiShoppingBag, FiMenu, FiX, FiUser, FiHeart, FiLogOut, 
  FiSettings, FiPackage, FiSearch, FiChevronDown,
  FiHome, FiGrid, FiInfo, FiUsers, FiPhone, FiShield
} from "react-icons/fi";
import { useCart } from "../hooks/useCart";
import { useAuth } from "../hooks/useAuth";
import { useWishlist } from "../hooks/useWishlist";

export const Header = ({ onNavigate, currentPage, onCartClick }) => {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [userMenu, setUserMenu] = useState(false);
  const [searchModal, setSearchModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const { totalItems } = useCart();
  const { user, logout } = useAuth();
  const { wishlistCount } = useWishlist();
  
  const searchRef = useRef(null);
  
  const navItems = [
    { id: "home", label: "Home", icon: "🏠" },
    { id: "shop", label: "Shop", icon: "🛍️" },
    { id: "about", label: "About", icon: "📖" },
    { id: "team", label: "Team", icon: "👥" },
    { id: "contact", label: "Contact", icon: "📞" },
  ];
  
  // Category data for Mega Menu
  const megaMenuCategories = [
    { name: "Electronics", icon: "📱", items: ["Smartphones", "Laptops", "Tablets", "Audio"], link: "electronics" },
    { name: "Fashion", icon: "👕", items: ["Men", "Women", "Kids", "Accessories"], link: "fashion" },
    { name: "Home & Living", icon: "🏠", items: ["Furniture", "Decor", "Kitchen", "Bedding"], link: "home" },
    { name: "Sports", icon: "⚽", items: ["Equipment", "Clothing", "Shoes", "Accessories"], link: "sports" }
  ];
  
  const handleCategoryClick = (categoryName, subcategory = null) => {
    localStorage.setItem('selectedCategory', categoryName);
    if (subcategory) {
      localStorage.setItem('selectedSubcategory', subcategory);
    }
    onNavigate("shop");
    setMobileMenu(false);
  };
  
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchModal(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  
  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      localStorage.setItem('searchQuery', searchQuery);
      onNavigate("shop");
      setSearchModal(false);
      setSearchQuery("");
    }
  };
  
  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "glass-effect py-3 shadow-2xl" : "bg-transparent py-5"
      }`}>
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              onClick={() => onNavigate("home")}
              className="flex items-center gap-2 group"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full blur-xl opacity-75 group-hover:opacity-100 transition"></div>
                <FiShoppingBag className="relative text-3xl text-white group-hover:scale-110 transition" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                GlobalShop
              </span>
            </motion.button>

            {/* Desktop Navigation with Mega Menu */}
            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <div key={item.id} className="relative group">
                  <button
                    onClick={() => onNavigate(item.id)}
                    className={`px-4 py-2 rounded-xl transition-all flex items-center gap-1 ${
                      currentPage === item.id 
                        ? "text-blue-400 bg-white/10" 
                        : "text-gray-300 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    <span>{item.icon}</span>
                    <span>{item.label}</span>
                    {item.id === "shop" && <FiChevronDown size={14} className="ml-1 group-hover:rotate-180 transition" />}
                  </button>
                  
                  {/* Mega Menu Dropdown - ONLY for Shop */}
                  {item.id === "shop" && (
                    <div className="absolute top-full left-0 mt-2 w-[900px] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                      <div className="glass-effect rounded-2xl p-6 shadow-2xl">
                        <div className="grid grid-cols-4 gap-6">
                          {megaMenuCategories.map((cat, idx) => (
                            <div key={idx}>
                              <div 
                                onClick={() => handleCategoryClick(cat.name)}
                                className="flex items-center gap-2 text-white font-semibold mb-3 cursor-pointer hover:text-blue-400 transition"
                              >
                                <span className="text-2xl">{cat.icon}</span>
                                {cat.name}
                              </div>
                              <ul className="space-y-2">
                                {cat.items.map((item, i) => (
                                  <li key={i}>
                                    <button 
                                      onClick={() => handleCategoryClick(cat.name, item)}
                                      className="text-gray-400 hover:text-blue-400 text-sm transition w-full text-left"
                                    >
                                      {item}
                                    </button>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                        <div className="mt-6 pt-4 border-t border-white/10">
                          <button 
                            onClick={() => handleCategoryClick('all')}
                            className="text-blue-400 text-sm flex items-center gap-1 hover:gap-2 transition"
                          >
                            View All Categories →
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* Right side actions */}
            <div className="flex items-center gap-3">
              {/* Search Button */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setSearchModal(true)}
                className="hidden md:block p-2 rounded-full glass-effect hover:bg-white/20 transition"
              >
                <FiSearch className="text-xl text-white" />
              </motion.button>

              {/* Wishlist Button */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => onNavigate("wishlist")}
                className="relative hidden md:block p-2 rounded-full glass-effect hover:bg-white/20 transition"
              >
                <FiHeart className="text-xl text-white" />
                {wishlistCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full text-xs text-white flex items-center justify-center"
                  >
                    {wishlistCount}
                  </motion.span>
                )}
              </motion.button>

              {/* Cart Button */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={onCartClick}
                className="relative p-2 rounded-full glass-effect hover:bg-white/20 transition"
              >
                <FiShoppingBag className="text-xl text-white" />
                {totalItems > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full text-xs text-white flex items-center justify-center"
                  >
                    {totalItems}
                  </motion.span>
                )}
              </motion.button>

              {/* User Menu */}
              <div className="relative">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setUserMenu(!userMenu)}
                  className="p-2 rounded-full glass-effect hover:bg-white/20 transition"
                >
                  <FiUser className="text-xl text-white" />
                </motion.button>
                
                <AnimatePresence>
                  {userMenu && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 top-12 w-72 glass-effect rounded-2xl shadow-2xl overflow-hidden z-50"
                    >
                      {user ? (
                        <div>
                          <div className="p-4 border-b border-white/10 flex items-center gap-3 bg-gradient-to-r from-blue-500/10 to-purple-500/10">
                            <img src={user.avatar} className="w-12 h-12 rounded-full border-2 border-blue-400" alt="avatar" />
                            <div>
                              <div className="text-white font-semibold">{user.name}</div>
                              <div className="text-gray-400 text-sm">{user.email}</div>
                              <div className="flex items-center gap-2 mt-1">
                                <div className="text-green-400 text-xs flex items-center gap-1">
                                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                                  Active
                                </div>
                                {user.role === 'admin' && (
                                  <span className="text-xs bg-yellow-500/20 text-yellow-400 px-2 py-0.5 rounded-full">
                                    Admin
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                          <div className="py-2">
                            {/* ADMIN DASHBOARD LINK - MUHIM QISM */}
                            {user.role === 'admin' && (
                              <button 
                                onClick={() => { onNavigate("admin"); setUserMenu(false); }} 
                                className="w-full px-4 py-2.5 text-left text-yellow-400 hover:bg-white/10 flex items-center gap-3 transition"
                              >
                                <FiShield /> Admin Dashboard
                              </button>
                            )}
                            <button onClick={() => { onNavigate("profile"); setUserMenu(false); }} className="w-full px-4 py-2.5 text-left text-gray-300 hover:bg-white/10 flex items-center gap-3 transition">
                              <FiUser /> My Profile
                            </button>
                            <button onClick={() => { onNavigate("orders"); setUserMenu(false); }} className="w-full px-4 py-2.5 text-left text-gray-300 hover:bg-white/10 flex items-center gap-3 transition">
                              <FiPackage /> My Orders
                            </button>
                            <button onClick={() => { onNavigate("wishlist"); setUserMenu(false); }} className="w-full px-4 py-2.5 text-left text-gray-300 hover:bg-white/10 flex items-center gap-3 transition">
                              <FiHeart /> Wishlist
                            </button>
                            <button onClick={() => { onNavigate("settings"); setUserMenu(false); }} className="w-full px-4 py-2.5 text-left text-gray-300 hover:bg-white/10 flex items-center gap-3 transition">
                              <FiSettings /> Settings
                            </button>
                          </div>
                          <div className="border-t border-white/10 p-2">
                            <button onClick={() => { logout(); onNavigate("home"); setUserMenu(false); }} className="w-full px-4 py-2.5 text-left text-red-400 hover:bg-white/10 flex items-center gap-3 transition rounded-xl">
                              <FiLogOut /> Logout
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="p-4">
                          <div className="text-center mb-4">
                            <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
                              <FiUser className="text-3xl text-white" />
                            </div>
                            <h4 className="text-white font-semibold">Welcome Back!</h4>
                            <p className="text-gray-400 text-sm">Sign in to your account</p>
                          </div>
                          <button onClick={() => { onNavigate("login"); setUserMenu(false); }} className="w-full py-2.5 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold mb-2">
                            Login
                          </button>
                          <button onClick={() => { onNavigate("register"); setUserMenu(false); }} className="w-full py-2.5 rounded-xl glass-effect text-white">
                            Create Account
                          </button>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Mobile Menu Button */}
              <button onClick={() => setMobileMenu(!mobileMenu)} className="lg:hidden p-2 rounded-full glass-effect">
                {mobileMenu ? <FiX className="text-white" /> : <FiMenu className="text-white" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenu && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="lg:hidden glass-effect mt-4 py-4 px-4 max-h-[80vh] overflow-y-auto"
            >
              <div className="flex flex-col gap-3">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => { onNavigate(item.id); setMobileMenu(false); }}
                    className={`text-lg py-2 flex items-center gap-2 ${currentPage === item.id ? "text-blue-400" : "text-gray-300"}`}
                  >
                    <span>{item.icon}</span> {item.label}
                  </button>
                ))}
                
                {/* Mobile Mega Menu Categories */}
                <div className="mt-2 pt-2 border-t border-white/10">
                  <p className="text-gray-400 text-sm mb-2">Categories</p>
                  {megaMenuCategories.map((cat, idx) => (
                    <div key={idx} className="mb-3">
                      <button 
                        onClick={() => { handleCategoryClick(cat.name); setMobileMenu(false); }}
                        className="text-white font-semibold py-1 flex items-center gap-2"
                      >
                        <span>{cat.icon}</span> {cat.name}
                      </button>
                      <div className="pl-7 flex flex-wrap gap-2 mt-1">
                        {cat.items.map((item, i) => (
                          <button 
                            key={i}
                            onClick={() => { handleCategoryClick(cat.name, item); setMobileMenu(false); }}
                            className="text-gray-400 text-sm hover:text-blue-400 transition"
                          >
                            {item}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                  <button 
                    onClick={() => { handleCategoryClick('all'); setMobileMenu(false); }}
                    className="text-blue-400 text-sm mt-2 block"
                  >
                    View All Categories →
                  </button>
                </div>
                
                <hr className="border-white/10" />
                
                {/* Mobile Menu Admin Link */}
                {user?.role === 'admin' && (
                  <button 
                    onClick={() => { onNavigate("admin"); setMobileMenu(false); }} 
                    className="text-yellow-400 py-2 flex items-center gap-2"
                  >
                    <FiShield /> Admin Dashboard
                  </button>
                )}
                <button onClick={() => { onNavigate("wishlist"); setMobileMenu(false); }} className="text-gray-300 py-2 flex items-center gap-2">
                  <FiHeart /> Wishlist
                </button>
                <button onClick={() => { onNavigate("profile"); setMobileMenu(false); }} className="text-gray-300 py-2 flex items-center gap-2">
                  <FiUser /> Profile
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Search Modal */}
      <AnimatePresence>
        {searchModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4"
            onClick={() => setSearchModal(false)}
          >
            <motion.div
              ref={searchRef}
              initial={{ scale: 0.9, y: -50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: -50 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl"
            >
              <form onSubmit={handleSearch} className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  className="w-full px-6 py-5 text-xl bg-white/10 border border-white/20 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition"
                  autoFocus
                />
                <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 p-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white">
                  <FiSearch className="text-xl" />
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};