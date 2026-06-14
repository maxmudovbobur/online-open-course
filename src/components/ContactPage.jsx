import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiMail, FiPhone, FiMapPin, FiSend, FiMessageSquare, 
  FiClock, FiGlobe, FiTwitter, FiFacebook, FiInstagram, 
  FiLinkedin, FiYoutube, FiCheckCircle, FiAlertCircle,
  FiHelpCircle, FiHeadphones, FiDownload, FiStar,
  FiUsers, FiGlobe as FiWorld, FiCoffee, FiAward
} from 'react-icons/fi';
import toast from 'react-hot-toast';

export const ContactPage = () => {
  const [formData, setFormData] = useState({ 
    name: '', 
    email: '', 
    phone: '',
    subject: '',
    message: '',
    priority: 'normal'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeTab, setActiveTab] = useState('contact');
  const [faqOpen, setFaqOpen] = useState(null);
  const [liveChatOpen, setLiveChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { type: 'bot', message: 'Hello! How can I help you today?' }
  ]);
  const [chatInput, setChatInput] = useState('');
  
  // Live chat simulation
  const sendChatMessage = () => {
    if (!chatInput.trim()) return;
    setChatMessages(prev => [...prev, { type: 'user', message: chatInput }]);
    setChatInput('');
    setTimeout(() => {
      setChatMessages(prev => [...prev, { 
        type: 'bot', 
        message: 'Thank you for your message. Our team will get back to you shortly!' 
      }]);
    }, 1000);
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    toast.success('Message sent successfully! Our team will contact you within 24 hours.');
    setFormData({ name: '', email: '', phone: '', subject: '', message: '', priority: 'normal' });
    setIsSubmitting(false);
  };
  
  const contacts = [
    { icon: FiMail, title: "Email Support", value: "support@globalshop.com", sub: "24/7 response", action: "mailto:support@globalshop.com", color: "from-blue-500 to-cyan-500" },
    { icon: FiPhone, title: "Phone Support", value: "+1 (555) 123-4567", sub: "Mon-Fri 9AM-6PM", action: "tel:+15551234567", color: "from-green-500 to-emerald-500" },
    { icon: FiMessageSquare, title: "Live Chat", value: "Chat with us", sub: "Available now", action: "#", color: "from-purple-500 to-pink-500", onClick: () => setLiveChatOpen(true) },
    { icon: FiMapPin, title: "Headquarters", value: "123 Tech Street", sub: "Silicon Valley, CA", action: "#", color: "from-orange-500 to-red-500" },
    { icon: FiClock, title: "Business Hours", value: "24/7 Support", sub: "365 days a year", action: "#", color: "from-indigo-500 to-purple-500" },
    { icon: FiGlobe, title: "Global Offices", value: "15+ Locations", sub: "Worldwide presence", action: "#", color: "from-teal-500 to-green-500" }
  ];
  
  const faqs = [
    { q: "How do I track my order?", a: "You can track your order from the 'My Orders' page in your account dashboard. You'll also receive tracking information via email." },
    { q: "What is your return policy?", a: "We offer 30-day returns for all unused items in original packaging. Free returns on defective products." },
    { q: "Do you ship internationally?", a: "Yes! We ship to over 200 countries worldwide. Shipping costs vary by location." },
    { q: "How can I change my order?", a: "Contact our support within 1 hour of placing your order to make changes." },
    { q: "Are my payments secure?", a: "Absolutely! We use 256-bit SSL encryption and never store your payment information." },
    { q: "How do I contact support?", a: "Use the contact form, live chat, or call our 24/7 support hotline." }
  ];
  
  const stats = [
    { icon: FiUsers, value: "1M+", label: "Happy Customers" },
    { icon: FiHeadphones, value: "24/7", label: "Support Available" },
    { icon: FiCheckCircle, value: "99.9%", label: "Satisfaction Rate" },
    { icon: FiCoffee, value: "15min", label: "Avg Response Time" }
  ];
  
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
              <span className="text-blue-400 text-sm font-semibold">📞 Get in Touch</span>
            </motion.div>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">
              Contact{' '}
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Us
              </span>
            </h1>
            <p className="text-gray-300 text-xl max-w-2xl mx-auto">
              We're here to help! Reach out to our team for any questions or support.
            </p>
          </motion.div>
        </div>
      </section>
      
      {/* Stats Section */}
      <div className="container mx-auto px-4 mb-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="glass-effect rounded-2xl p-4 text-center"
            >
              <stat.icon className="text-3xl text-blue-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-white">{stat.value}</div>
              <div className="text-gray-400 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Tabs */}
      <div className="container mx-auto px-4 mb-8">
        <div className="flex justify-center gap-4">
          {[
            { id: 'contact', label: 'Contact Form', icon: <FiMail /> },
            { id: 'faq', label: 'FAQ', icon: <FiHelpCircle /> },
            { id: 'support', label: 'Support', icon: <FiHeadphones /> }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 rounded-full flex items-center gap-2 transition-all ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                  : 'glass-effect text-gray-400 hover:text-white'
              }`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>
      </div>
      
      {/* Contact Cards Grid */}
      <div className="container mx-auto px-4 mb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {contacts.map((contact, idx) => (
            <motion.a
              key={idx}
              href={contact.action}
              onClick={contact.onClick}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="glass-effect rounded-2xl p-6 text-center group cursor-pointer"
            >
              <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r ${contact.color} flex items-center justify-center group-hover:scale-110 transition`}>
                <contact.icon className="text-2xl text-white" />
              </div>
              <h3 className="text-xl font-bold text-white">{contact.title}</h3>
              <p className="text-blue-400 font-semibold mt-1">{contact.value}</p>
              <p className="text-gray-500 text-sm mt-1">{contact.sub}</p>
            </motion.a>
          ))}
        </div>
      </div>
      
      {/* Main Content Area */}
      <div className="container mx-auto px-4">
        {activeTab === 'contact' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-effect rounded-3xl p-8 max-w-3xl mx-auto"
          >
            <h2 className="text-3xl font-bold text-white text-center mb-6">Send us a message</h2>
            <p className="text-gray-400 text-center mb-8">Fill out the form below and we'll get back to you within 24 hours</p>
            
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-gray-300 text-sm mb-2">Full Name *</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl glass-effect text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 border border-white/10"
                    placeholder="John Doe"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-300 text-sm mb-2">Email Address *</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl glass-effect text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 border border-white/10"
                    placeholder="john@example.com"
                    required
                  />
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-gray-300 text-sm mb-2">Phone Number</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl glass-effect text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 border border-white/10"
                    placeholder="+1 234 567 8900"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 text-sm mb-2">Subject *</label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl glass-effect text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 border border-white/10"
                    placeholder="How can we help?"
                    required
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-gray-300 text-sm mb-2">Priority</label>
                <select
                  value={formData.priority}
                  onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl glass-effect text-white focus:outline-none focus:border-blue-500 border border-white/10"
                >
                  <option value="normal">Normal</option>
                  <option value="high">High Priority</option>
                  <option value="urgent">Urgent</option>
                </select>
              </div>
              
              <div>
                <label className="block text-gray-300 text-sm mb-2">Message *</label>
                <textarea
                  rows="6"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl glass-effect text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 border border-white/10"
                  placeholder="Describe your issue or question in detail..."
                  required
                />
              </div>
              
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold text-lg flex items-center justify-center gap-2 disabled:opacity-50 transition-all hover:shadow-lg"
              >
                {isSubmitting ? (
                  <>Sending... <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" /></>
                ) : (
                  <>Send Message <FiSend /></>
                )}
              </button>
            </form>
          </motion.div>
        )}
        
        {activeTab === 'faq' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-effect rounded-3xl p-8 max-w-3xl mx-auto"
          >
            <h2 className="text-3xl font-bold text-white text-center mb-6">Frequently Asked Questions</h2>
            <p className="text-gray-400 text-center mb-8">Find answers to common questions about our platform</p>
            
            <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <div key={idx} className="glass-effect rounded-xl overflow-hidden">
                  <button
                    onClick={() => setFaqOpen(faqOpen === idx ? null : idx)}
                    className="w-full px-6 py-4 flex justify-between items-center text-left hover:bg-white/5 transition"
                  >
                    <span className="text-white font-semibold">{faq.q}</span>
                    <motion.span
                      animate={{ rotate: faqOpen === idx ? 180 : 0 }}
                      className="text-blue-400 text-xl"
                    >
                      ▼
                    </motion.span>
                  </button>
                  <AnimatePresence>
                    {faqOpen === idx && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="px-6 pb-4"
                      >
                        <p className="text-gray-400">{faq.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </motion.div>
        )}
        
        {activeTab === 'support' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-effect rounded-3xl p-8 max-w-3xl mx-auto text-center"
          >
            <FiHeadphones className="text-6xl text-blue-400 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-white mb-4">24/7 Premium Support</h2>
            <p className="text-gray-400 mb-6">Our dedicated support team is available around the clock to assist you</p>
            
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="glass-effect rounded-xl p-4">
                <FiMail className="text-2xl text-blue-400 mx-auto mb-2" />
                <div className="text-white font-semibold">Email Support</div>
                <div className="text-gray-400 text-sm">Response within 1 hour</div>
              </div>
              <div className="glass-effect rounded-xl p-4">
                <FiPhone className="text-2xl text-green-400 mx-auto mb-2" />
                <div className="text-white font-semibold">Phone Support</div>
                <div className="text-gray-400 text-sm">Immediate assistance</div>
              </div>
            </div>
            
            <div className="flex justify-center gap-4">
              {[FiTwitter, FiFacebook, FiInstagram, FiLinkedin, FiYoutube].map((Icon, idx) => (
                <a key={idx} href="#" className="w-10 h-10 rounded-full glass-effect flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </div>
      
      {/* Map Section */}
      <div className="container mx-auto px-4 mt-12">
        <div className="glass-effect rounded-3xl overflow-hidden h-64 bg-gradient-to-r from-blue-500/20 to-purple-500/20 flex items-center justify-center">
          <div className="text-center">
            <FiMapPin className="text-4xl text-blue-400 mx-auto mb-2" />
            <p className="text-gray-400">Interactive Map Loading...</p>
            <p className="text-gray-500 text-sm">123 Tech Street, Silicon Valley, CA</p>
          </div>
        </div>
      </div>
      
      {/* Live Chat Modal */}
      <AnimatePresence>
        {liveChatOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLiveChatOpen(false)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 50 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-effect rounded-3xl w-full max-w-md flex flex-col h-[500px]"
            >
              <div className="p-4 border-b border-white/10 flex justify-between items-center bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-t-3xl">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <h3 className="text-white font-semibold">Live Chat Support</h3>
                </div>
                <button onClick={() => setLiveChatOpen(false)} className="text-gray-400 hover:text-white">✕</button>
              </div>
              
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {chatMessages.map((msg, idx) => (
                  <div key={idx} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] p-3 rounded-xl ${
                      msg.type === 'user' 
                        ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                        : 'glass-effect text-gray-300'
                    }`}>
                      {msg.message}
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="p-4 border-t border-white/10 flex gap-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && sendChatMessage()}
                  placeholder="Type your message..."
                  className="flex-1 px-4 py-2 rounded-xl glass-effect text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 border border-white/10"
                />
                <button onClick={sendChatMessage} className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white">
                  Send
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};