import React from 'react';
import { motion } from 'framer-motion';
import { FiGlobe, FiUsers, FiTruck, FiShield, FiAward, FiClock } from 'react-icons/fi';

export const AboutPage = () => {
  const stats = [
    { icon: FiGlobe, value: "200+", label: "Countries" },
    { icon: FiUsers, value: "1M+", label: "Customers" },
    { icon: FiTruck, value: "50K+", label: "Deliveries" },
    { icon: FiShield, value: "100%", label: "Secure" },
    { icon: FiAward, value: "500+", label: "Brands" },
    { icon: FiClock, value: "24/7", label: "Support" },
  ];

  return (
    <div className="pt-24 pb-20">
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4">About <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">GlobalShop</span></h1>
          <p className="text-gray-300 text-xl max-w-3xl mx-auto">Revolutionizing e-commerce with cutting-edge technology</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-12">
          {stats.map((stat, idx) => (
            <div key={idx} className="glass-effect rounded-2xl p-6 text-center">
              <stat.icon className="text-4xl text-blue-400 mx-auto mb-3" />
              <div className="text-2xl font-bold text-white">{stat.value}</div>
              <div className="text-gray-400 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="glass-effect rounded-3xl p-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Join Our Journey</h2>
          <p className="text-gray-300">Be part of the e-commerce revolution. Shop with confidence, sell with ease.</p>
        </div>
      </div>
    </div>
  );
};