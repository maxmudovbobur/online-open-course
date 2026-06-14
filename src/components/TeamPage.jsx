import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiLinkedin, FiTwitter, FiGithub, FiMail, FiMapPin, 
  FiBriefcase, FiAward, FiHeart, FiUsers, FiGlobe,
  FiTrendingUp, FiZap, FiStar, FiCoffee, FiTarget
} from 'react-icons/fi';

export const TeamPage = () => {
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  
  const departments = [
    { id: 'all', name: 'All', count: 24 },
    { id: 'leadership', name: 'Leadership', count: 6 },
    { id: 'engineering', name: 'Engineering', count: 8 },
    { id: 'design', name: 'Design', count: 4 },
    { id: 'product', name: 'Product', count: 3 },
    { id: 'marketing', name: 'Marketing', count: 3 },
  ];
  
  const team = [
    // Leadership
    { name: "Alex Morgan", role: "CEO & Founder", department: "leadership", bio: "Former Amazon executive with 15+ years experience in e-commerce", image: "https://randomuser.me/api/portraits/men/1.jpg", social: { linkedin: "#", twitter: "#", email: "alex@globalshop.com" }, achievements: ["Forbes 30 Under 30", "Tech Innovator Award"], location: "San Francisco, CA" },
    { name: "Sarah Chen", role: "CTO", department: "leadership", bio: "Tech visionary leading our AI innovation and machine learning initiatives", image: "https://randomuser.me/api/portraits/women/2.jpg", social: { linkedin: "#", twitter: "#", github: "#" }, achievements: ["Women in Tech Award", "AI Excellence Award"], location: "Seattle, WA" },
    { name: "Michael Rodriguez", role: "Head of Product", department: "leadership", bio: "Product specialist with 10+ years in e-commerce platforms", image: "https://randomuser.me/api/portraits/men/3.jpg", social: { linkedin: "#", twitter: "#" }, achievements: ["Product of the Year", "Innovation Leader"], location: "Austin, TX" },
    
    // Engineering
    { name: "David Kim", role: "Senior Backend Engineer", department: "engineering", bio: "Full-stack architect with expertise in scalable systems", image: "https://randomuser.me/api/portraits/men/5.jpg", social: { linkedin: "#", github: "#" }, achievements: ["Open Source Contributor", "Tech Lead"], location: "New York, NY" },
    { name: "Anna Petrova", role: "Frontend Lead", department: "engineering", bio: "React expert and UI performance specialist", image: "https://randomuser.me/api/portraits/women/8.jpg", social: { linkedin: "#", github: "#", twitter: "#" }, achievements: ["Google Developer Expert", "Speaker at ReactConf"], location: "Boston, MA" },
    { name: "James Wilson", role: "DevOps Engineer", department: "engineering", bio: "Cloud infrastructure and CI/CD specialist", image: "https://randomuser.me/api/portraits/men/9.jpg", social: { linkedin: "#", github: "#" }, achievements: ["AWS Certified", "Kubernetes Champion"], location: "Chicago, IL" },
    { name: "Maria Garcia", role: "Mobile Engineer", department: "engineering", bio: "iOS and Android development expert", image: "https://randomuser.me/api/portraits/women/10.jpg", social: { linkedin: "#", github: "#" }, achievements: ["Published Apps with 1M+ downloads"], location: "Miami, FL" },
    { name: "Thomas Lee", role: "Database Architect", department: "engineering", bio: "Data optimization and scalability specialist", image: "https://randomuser.me/api/portraits/men/11.jpg", social: { linkedin: "#", github: "#" }, achievements: ["Database Expert Certification"], location: "Denver, CO" },
    
    // Design
    { name: "Emily Watson", role: "Lead Designer", department: "design", bio: "Award-winning UI/UX designer with 8+ years experience", image: "https://randomuser.me/api/portraits/women/4.jpg", social: { linkedin: "#", twitter: "#", dribbble: "#" }, achievements: ["Awwwards Winner", "Design Excellence Award"], location: "Los Angeles, CA" },
    { name: "Chris Brown", role: "Product Designer", department: "design", bio: "Interaction design and user research specialist", image: "https://randomuser.me/api/portraits/men/12.jpg", social: { linkedin: "#", dribbble: "#" }, achievements: ["UX Design Award"], location: "Portland, OR" },
    { name: "Lisa Anderson", role: "UI Designer", department: "design", bio: "Visual design and design systems expert", image: "https://randomuser.me/api/portraits/women/13.jpg", social: { linkedin: "#", dribbble: "#" }, achievements: ["Design System of the Year"], location: "San Diego, CA" },
    
    // Product
    { name: "Rachel Green", role: "Product Manager", department: "product", bio: "Agile product development and market strategy", image: "https://randomuser.me/api/portraits/women/14.jpg", social: { linkedin: "#", twitter: "#" }, achievements: ["Product Launch Success", "PM of the Year"], location: "San Francisco, CA" },
    { name: "Kevin Hart", role: "Product Analyst", department: "product", bio: "Data-driven product decisions and user insights", image: "https://randomuser.me/api/portraits/men/15.jpg", social: { linkedin: "#" }, achievements: ["Data Analytics Certification"], location: "Seattle, WA" },
    
    // Marketing
    { name: "Jessica Lee", role: "Head of Marketing", department: "marketing", bio: "Growth marketing and brand strategy expert", image: "https://randomuser.me/api/portraits/women/6.jpg", social: { linkedin: "#", twitter: "#" }, achievements: ["Marketing Campaign of the Year"], location: "New York, NY" },
    { name: "Mark Taylor", role: "Content Strategist", department: "marketing", bio: "SEO and content marketing specialist", image: "https://randomuser.me/api/portraits/men/16.jpg", social: { linkedin: "#", twitter: "#" }, achievements: ["Content Marketing Award"], location: "Chicago, IL" },
    { name: "Sophie Chen", role: "Social Media Manager", department: "marketing", bio: "Community engagement and brand awareness", image: "https://randomuser.me/api/portraits/women/17.jpg", social: { linkedin: "#", twitter: "#", instagram: "#" }, achievements: ["Social Media Excellence Award"], location: "Austin, TX" },
  ];
  
  const companyStats = [
    { icon: FiUsers, value: "50+", label: "Team Members", color: "from-blue-500 to-cyan-500" },
    { icon: FiGlobe, value: "15+", label: "Countries", color: "from-green-500 to-emerald-500" },
    { icon: FiAward, value: "25+", label: "Awards Won", color: "from-yellow-500 to-orange-500" },
    { icon: FiCoffee, value: "2000+", label: "Coffee/day", color: "from-purple-500 to-pink-500" },
  ];
  
  const filteredTeam = selectedDepartment === 'all' 
    ? team 
    : team.filter(member => member.department === selectedDepartment);
  
  return (
    <div className="pt-24 pb-20 overflow-hidden">
      {/* Hero Section */}
      <section className="relative mb-12">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl opacity-20 animate-float"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl opacity-20 animate-float-slow"></div>
        </div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="inline-block px-4 py-2 rounded-full glass-effect mb-6"
            >
              <span className="text-blue-400 text-sm font-semibold">👥 Meet the Team</span>
            </motion.div>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">
              Our <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">Team</span>
            </h1>
            <p className="text-gray-300 text-xl max-w-2xl mx-auto">
              Meet the brilliant minds behind GlobalShop - passionate innovators 
              dedicated to revolutionizing e-commerce.
            </p>
          </motion.div>
        </div>
      </section>
      
      {/* Stats Section */}
      <div className="container mx-auto px-4 mb-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {companyStats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="glass-effect rounded-2xl p-4 text-center"
            >
              <div className={`w-12 h-12 mx-auto mb-3 rounded-full bg-gradient-to-r ${stat.color} flex items-center justify-center`}>
                <stat.icon className="text-white text-xl" />
              </div>
              <div className="text-2xl font-bold text-white">{stat.value}</div>
              <div className="text-gray-400 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Department Filters */}
      <div className="container mx-auto px-4 mb-10">
        <div className="flex flex-wrap justify-center gap-3">
          {departments.map(dept => (
            <button
              key={dept.id}
              onClick={() => setSelectedDepartment(dept.id)}
              className={`px-5 py-2 rounded-full font-medium transition-all ${
                selectedDepartment === dept.id
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                  : 'glass-effect text-gray-400 hover:text-white'
              }`}
            >
              {dept.name}
              <span className="ml-2 text-xs opacity-75">({dept.count})</span>
            </button>
          ))}
        </div>
      </div>
      
      {/* Team Grid */}
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredTeam.map((member, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ y: -8 }}
              className="glass-effect rounded-2xl overflow-hidden group cursor-pointer"
            >
              {/* Image with overlay */}
              <div className="relative overflow-hidden">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition" />
                
                {/* Social Icons Overlay */}
                <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-3 opacity-0 group-hover:opacity-100 transition">
                  {member.social.linkedin && (
                    <a href="#" className="p-2 rounded-full bg-white/20 hover:bg-blue-500 transition">
                      <FiLinkedin size={16} className="text-white" />
                    </a>
                  )}
                  {member.social.twitter && (
                    <a href="#" className="p-2 rounded-full bg-white/20 hover:bg-sky-500 transition">
                      <FiTwitter size={16} className="text-white" />
                    </a>
                  )}
                  {member.social.github && (
                    <a href="#" className="p-2 rounded-full bg-white/20 hover:bg-gray-700 transition">
                      <FiGithub size={16} className="text-white" />
                    </a>
                  )}
                  {member.social.email && (
                    <a href="#" className="p-2 rounded-full bg-white/20 hover:bg-red-500 transition">
                      <FiMail size={16} className="text-white" />
                    </a>
                  )}
                </div>
              </div>
              
              {/* Content */}
              <div className="p-5">
                <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition">
                  {member.name}
                </h3>
                <p className="text-blue-400 text-sm mb-2">{member.role}</p>
                <p className="text-gray-400 text-sm mb-3 line-clamp-2">{member.bio}</p>
                
                {/* Location */}
                {member.location && (
                  <div className="flex items-center gap-1 text-gray-500 text-xs mb-2">
                    <FiMapPin size={12} />
                    <span>{member.location}</span>
                  </div>
                )}
                
                {/* Achievements */}
                {member.achievements && (
                  <div className="flex flex-wrap gap-1 mt-2">
                    {member.achievements.slice(0, 2).map((achievement, i) => (
                      <span key={i} className="text-[10px] px-1.5 py-0.5 rounded-full bg-yellow-500/20 text-yellow-400">
                        🏆 {achievement}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Join Our Team Section */}
      <section className="py-20 mt-10">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="glass-effect rounded-3xl p-12 text-center max-w-4xl mx-auto"
          >
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
              <FiHeart className="text-3xl text-white" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Join Our{' '}
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Team
              </span>
            </h2>
            <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
              We're always looking for talented individuals to join our mission. 
              Be part of something great!
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold"
              >
                View Open Positions
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 rounded-full glass-effect text-white font-semibold"
              >
                Contact Recruiting
              </motion.button>
            </div>
            
            {/* Benefits */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-8 border-t border-white/10">
              <div className="text-center">
                <FiBriefcase className="text-2xl text-blue-400 mx-auto mb-2" />
                <div className="text-white text-sm font-semibold">Remote Work</div>
              </div>
              <div className="text-center">
                <FiTrendingUp className="text-2xl text-green-400 mx-auto mb-2" />
                <div className="text-white text-sm font-semibold">Growth</div>
              </div>
              <div className="text-center">
                <FiAward className="text-2xl text-yellow-400 mx-auto mb-2" />
                <div className="text-white text-sm font-semibold">Learning</div>
              </div>
              <div className="text-center">
                <FiHeart className="text-2xl text-pink-400 mx-auto mb-2" />
                <div className="text-white text-sm font-semibold">Great Culture</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
      
      {/* Culture Values */}
      <section className="py-10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glass-effect rounded-2xl p-6 text-center">
              <FiZap className="text-3xl text-blue-400 mx-auto mb-3" />
              <h3 className="text-white font-semibold mb-2">Innovation First</h3>
              <p className="text-gray-400 text-sm">We embrace cutting-edge technology and creative solutions</p>
            </div>
            <div className="glass-effect rounded-2xl p-6 text-center">
              <FiUsers className="text-3xl text-green-400 mx-auto mb-3" />
              <h3 className="text-white font-semibold mb-2">Customer Obsessed</h3>
              <p className="text-gray-400 text-sm">Our customers are at the heart of everything we do</p>
            </div>
            <div className="glass-effect rounded-2xl p-6 text-center">
              <FiTarget className="text-3xl text-purple-400 mx-auto mb-3" />
              <h3 className="text-white font-semibold mb-2">Results Driven</h3>
              <p className="text-gray-400 text-sm">We focus on impact and measurable outcomes</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};