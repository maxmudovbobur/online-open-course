import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FiShoppingBag, FiFacebook, FiTwitter, FiInstagram, FiGithub, 
  FiMail, FiPhone, FiMapPin, FiGlobe, FiHeart, FiZap,
  FiLinkedin, FiYoutube, FiSend, FiCheckCircle,
  FiSmartphone, FiCreditCard, FiShield, FiTruck
} from 'react-icons/fi';
import toast from 'react-hot-toast';

export const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  
  const handleNewsletter = (e) => {
    e.preventDefault();
    if (newsletterEmail) {
      toast.success('Subscribed to newsletter! 🎉');
      setSubscribed(true);
      setNewsletterEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };
  
  const footerLinks = {
    company: [
      { name: 'About Us', link: 'about', icon: '🏢' },
      { name: 'Careers', link: 'careers', icon: '💼', badge: 'We\'re hiring!' },
      { name: 'Press', link: 'press', icon: '📰' },
      { name: 'Blog', link: 'blog', icon: '📝' },
      { name: 'Investors', link: 'investors', icon: '📈' }
    ],
    support: [
      { name: 'Help Center', link: 'help', icon: '❓' },
      { name: 'Returns', link: 'returns', icon: '🔄' },
      { name: 'Shipping Info', link: 'shipping', icon: '🚚' },
      { name: 'Payment Options', link: 'payment', icon: '💳' },
      { name: 'Track Order', link: 'track', icon: '📍' }
    ],
    legal: [
      { name: 'Privacy Policy', link: 'privacy', icon: '🔒' },
      { name: 'Terms of Service', link: 'terms', icon: '📜' },
      { name: 'Cookie Policy', link: 'cookie', icon: '🍪' },
      { name: 'Accessibility', link: 'accessibility', icon: '♿' },
      { name: 'GDPR', link: 'gdpr', icon: '🇪🇺' }
    ],
    shop: [
      { name: 'New Arrivals', link: 'new', icon: '✨' },
      { name: 'Bestsellers', link: 'bestsellers', icon: '🏆' },
      { name: 'On Sale', link: 'sale', icon: '🔥' },
      { name: 'Gift Cards', link: 'gift', icon: '🎁' },
      { name: 'Wishlist', link: 'wishlist', icon: '❤️' }
    ]
  };

  const socialIcons = [
    { icon: FiFacebook, href: '#', color: 'hover:text-blue-500', name: 'Facebook' },
    { icon: FiTwitter, href: '#', color: 'hover:text-sky-400', name: 'Twitter' },
    { icon: FiInstagram, href: '#', color: 'hover:text-pink-500', name: 'Instagram' },
    { icon: FiLinkedin, href: '#', color: 'hover:text-blue-600', name: 'LinkedIn' },
    { icon: FiYoutube, href: '#', color: 'hover:text-red-600', name: 'YouTube' },
    { icon: FiGithub, href: '#', color: 'hover:text-gray-400', name: 'GitHub' }
  ];

  const paymentMethods = [
    { name: 'Visa', icon: '💳', color: 'from-blue-600 to-blue-400' },
    { name: 'Mastercard', icon: '💳', color: 'from-red-600 to-orange-400' },
    { name: 'Amex', icon: '💳', color: 'from-blue-500 to-cyan-400' },
    { name: 'PayPal', icon: '💙', color: 'from-blue-700 to-blue-500' },
    { name: 'Apple Pay', icon: '🍎', color: 'from-gray-800 to-gray-600' },
    { name: 'Google Pay', icon: '🟢', color: 'from-green-600 to-green-400' }
  ];

  const awards = [
    { name: 'Best E-commerce 2024', icon: '🏆' },
    { name: 'Customer Choice', icon: '⭐' },
    { name: 'Fastest Growing', icon: '📈' },
    { name: 'Secure Shopping', icon: '🔒' }
  ];

  return (
    <footer className="relative mt-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/20 to-black/50"></div>
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl opacity-5 animate-float"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl opacity-5 animate-float-slow"></div>

      <div className="relative container mx-auto px-4 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
                <FiShoppingBag className="text-white text-xl" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                GlobalShop
              </span>
            </div>
            <p className="text-gray-400 mb-4 leading-relaxed">
              The world's most advanced online shopping platform. 
              Connecting millions of customers with premium products 
              from around the globe since 2020.
            </p>
            
            <div className="flex gap-3 mb-4">
              <div className="flex items-center gap-1 text-green-400 text-sm">
                <FiShield /> Secure
              </div>
              <div className="flex items-center gap-1 text-blue-400 text-sm">
                <FiTruck /> Fast
              </div>
              <div className="flex items-center gap-1 text-purple-400 text-sm">
                <FiHeart /> Trusted
              </div>
            </div>
            
            <div className="flex gap-3 mb-6">
              {socialIcons.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className={`p-2 rounded-full glass-effect text-gray-400 transition-all duration-300 ${social.color}`}
                  title={social.name}
                >
                  <social.icon className="text-xl" />
                </motion.a>
              ))}
            </div>
            
            <div className="flex flex-wrap gap-2">
              {awards.map((award, idx) => (
                <div key={idx} className="flex items-center gap-1 glass-effect rounded-full px-3 py-1 text-xs">
                  <span>{award.icon}</span>
                  <span className="text-gray-400">{award.name}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {Object.entries(footerLinks).map(([title, links], idx) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <h3 className="text-lg font-semibold text-white mb-4 capitalize flex items-center gap-2">
                <span className="w-1 h-4 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"></span>
                {title}
              </h3>
              <ul className="space-y-3">
                {links.map((link, i) => (
                  <li key={i}>
                    <a
                      href="#"
                      className="text-gray-400 hover:text-white transition-colors duration-300 hover:translate-x-1 inline-flex items-center gap-2 group"
                    >
                      <span className="text-sm">{link.icon}</span>
                      <span>{link.name}</span>
                      {link.badge && (
                        <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-red-500/20 text-red-400">
                          {link.badge}
                        </span>
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
        
        {/* Newsletter Section */}
        <div className="border-t border-white/10 pt-8 mb-8">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                <FiMail className="text-blue-400" /> Subscribe to our Newsletter
              </h3>
              <p className="text-gray-400 text-sm">
                Get 10% off your first order and receive exclusive offers
              </p>
            </div>
            <form onSubmit={handleNewsletter} className="flex gap-3">
              <input
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-xl glass-effect text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 border border-white/10"
                required
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold flex items-center gap-2"
              >
                {subscribed ? <FiCheckCircle /> : <FiSend />}
                {subscribed ? 'Subscribed!' : 'Subscribe'}
              </motion.button>
            </form>
          </div>
        </div>
        
        {/* Payment Methods & App Stores */}
        <div className="border-t border-white/10 pt-8 mb-8">
          <div className="flex flex-wrap justify-between items-center gap-6">
            <div>
              <h4 className="text-gray-400 text-sm mb-3">Secure Payment Methods</h4>
              <div className="flex flex-wrap gap-3">
                {paymentMethods.map((method, idx) => (
                  <div
                    key={idx}
                    className={`px-3 py-1.5 rounded-lg bg-gradient-to-r ${method.color} bg-opacity-20 text-white text-sm flex items-center gap-1`}
                  >
                    <span>{method.icon}</span> {method.name}
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-gray-400 text-sm mb-3">Download our App</h4>
              <div className="flex gap-3">
                <motion.a
                  whileHover={{ scale: 1.02 }}
                  href="#"
                  className="flex items-center gap-2 px-4 py-2 rounded-xl glass-effect hover:bg-white/10 transition"
                >
                  <FiSmartphone className="text-white text-xl" />
                  <div>
                    <div className="text-[10px] text-gray-400">Download on</div>
                    <div className="text-white text-sm font-semibold">App Store</div>
                  </div>
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.02 }}
                  href="#"
                  className="flex items-center gap-2 px-4 py-2 rounded-xl glass-effect hover:bg-white/10 transition"
                >
                  <FiSmartphone className="text-white text-xl" />
                  <div>
                    <div className="text-[10px] text-gray-400">Get it on</div>
                    <div className="text-white text-sm font-semibold">Google Play</div>
                  </div>
                </motion.a>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © {currentYear} GlobalShop. All rights reserved. | 
            Made with <FiHeart className="inline text-red-400 mx-1" /> for the future of e-commerce
          </p>
          <p className="text-gray-500 text-xs mt-2">
            GlobalShop is a registered trademark. All prices are in USD.
          </p>
        </div>
      </div>
    </footer>
  );
};