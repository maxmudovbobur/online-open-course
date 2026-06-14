import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiPackage, FiTruck, FiCheckCircle, FiClock, FiArrowLeft, FiEye } from 'react-icons/fi';
import { useAuth } from '../hooks/useAuth';
import { useCart } from '../hooks/useCart';
import toast from 'react-hot-toast';

export const OrdersPage = ({ onNavigate }) => {
  const { user } = useAuth();
  const { addToCart } = useCart();
  const [orders, setOrders] = useState([]);
  const [expandedOrder, setExpandedOrder] = useState(null);

  useEffect(() => {
    const savedOrders = JSON.parse(localStorage.getItem('orders') || '[]');
    setOrders(savedOrders.filter(o => o.userId === user?.id));
  }, [user]);

  const getStatusIcon = (status) => {
    switch(status) {
      case 'delivered': return <FiCheckCircle className="text-green-400" />;
      case 'shipped': return <FiTruck className="text-blue-400" />;
      case 'pending': return <FiClock className="text-yellow-400" />;
      default: return <FiPackage className="text-gray-400" />;
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'delivered': return 'bg-green-500/20 text-green-400';
      case 'shipped': return 'bg-blue-500/20 text-blue-400';
      case 'pending': return 'bg-yellow-500/20 text-yellow-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  const handleReorder = (order) => {
    order.items.forEach(item => {
      addToCart({ id: item.id, name: item.name, price: item.price, image: item.image });
    });
    toast.success('Items added to cart!');
    onNavigate('cart');
  };

  if (!user) {
    return (
      <div className="pt-32 pb-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <FiPackage className="text-6xl text-gray-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">Please login to view orders</h2>
          <button onClick={() => onNavigate('login')} className="px-6 py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white">Login Now</button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="container mx-auto px-4 max-w-4xl">
        <button onClick={() => onNavigate('profile')} className="mb-6 flex items-center gap-2 text-gray-400 hover:text-white">
          <FiArrowLeft /> Back to Profile
        </button>
        <h1 className="text-4xl font-bold text-white mb-8 text-center">My Orders</h1>
        
        {orders.length === 0 ? (
          <div className="text-center py-12">
            <FiPackage className="text-6xl text-gray-500 mx-auto mb-4" />
            <p className="text-gray-400">You haven't placed any orders yet</p>
            <button onClick={() => onNavigate('shop')} className="mt-4 text-blue-400 hover:underline">Start Shopping</button>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order, idx) => (
              <motion.div key={order.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.1 }} className="glass-effect rounded-2xl overflow-hidden">
                <div className="p-5">
                  <div className="flex flex-wrap justify-between items-start gap-3">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(order.status)}`}>
                          {getStatusIcon(order.status)} {order.status?.toUpperCase()}
                        </span>
                        <span className="text-gray-400 text-sm">Order #{order.id}</span>
                      </div>
                      <div className="text-gray-400 text-sm">{new Date(order.date).toLocaleDateString()}</div>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => setExpandedOrder(expandedOrder === order.id ? null : order.id)} className="p-2 rounded-xl glass-effect hover:bg-white/10 transition flex items-center gap-1 text-sm">
                        <FiEye size={14} /> {expandedOrder === order.id ? 'Hide' : 'View Details'}
                      </button>
                    </div>
                  </div>
                </div>
                
                {expandedOrder === order.id && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} className="border-t border-white/10 p-5">
                    <div className="space-y-3 mb-4">
                      {order.items?.map(item => (
                        <div key={item.id} className="flex gap-3 p-3 glass-effect rounded-xl">
                          <img src={item.image} className="w-16 h-16 rounded-lg object-cover" />
                          <div className="flex-1">
                            <div className="flex justify-between">
                              <div><h5 className="text-white font-medium">{item.name}</h5><p className="text-gray-400 text-sm">Quantity: {item.quantity}</p></div>
                              <div className="text-right"><p className="text-white font-bold">${(item.price * item.quantity).toFixed(2)}</p><p className="text-gray-400 text-sm">${item.price} each</p></div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="border-t border-white/10 pt-4">
                      <div className="flex justify-between text-sm mb-2"><span className="text-gray-400">Subtotal</span><span className="text-white">${order.subtotal?.toFixed(2)}</span></div>
                      <div className="flex justify-between text-sm mb-2"><span className="text-gray-400">Shipping</span><span className="text-white">${order.shipping?.toFixed(2)}</span></div>
                      <div className="flex justify-between text-white font-bold mt-3 pt-3 border-t border-white/10"><span>Total</span><span>${order.total?.toFixed(2)}</span></div>
                    </div>
                    <button onClick={() => handleReorder(order)} className="w-full mt-4 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-medium">Reorder</button>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};