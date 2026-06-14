import React, { useState, useEffect } from 'react';
import { FiPackage, FiArrowLeft } from 'react-icons/fi';
import { useAuth } from '../hooks/useAuth';

export const OrdersPage = ({ onNavigate }) => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const savedOrders = JSON.parse(localStorage.getItem('orders') || '[]');
    console.log('All orders:', savedOrders);
    console.log('Current user:', user);
    
    if (user && user.id) {
      const userOrders = savedOrders.filter(o => o.userId === user.id);
      console.log('User orders:', userOrders);
      setOrders(userOrders);
    }
  }, [user]);

  if (!user) {
    return (
      <div className="pt-32 pb-20 min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
        <div className="text-center">
          <h2 className="text-2xl text-white">Please login to view orders</h2>
          <button onClick={() => onNavigate('login')} className="mt-4 px-6 py-2 bg-blue-500 rounded-lg text-white">
            Login Now
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-20 min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
      <div className="container mx-auto px-4 max-w-4xl">
        <button onClick={() => onNavigate('profile')} className="mb-6 flex items-center gap-2 text-gray-400 hover:text-white">
          <FiArrowLeft /> Back to Profile
        </button>
        
        <h1 className="text-3xl font-bold text-white mb-8">My Orders ({orders.length})</h1>
        
        {orders.length === 0 ? (
          <div className="text-center py-12 glass-effect rounded-2xl">
            <FiPackage className="text-6xl text-gray-500 mx-auto mb-4" />
            <p className="text-gray-400">No orders found</p>
            <button onClick={() => onNavigate('shop')} className="mt-4 px-6 py-2 bg-blue-500 rounded-lg text-white">
              Start Shopping
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order.id} className="glass-effect rounded-2xl p-4">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-white font-semibold">{order.id}</p>
                    <p className="text-gray-400 text-sm">{new Date(order.date).toLocaleDateString()}</p>
                    <span className={`inline-block px-2 py-1 rounded-full text-xs mt-2 ${
                      order.status === 'delivered' ? 'bg-green-500/20 text-green-400' :
                      order.status === 'shipped' ? 'bg-blue-500/20 text-blue-400' :
                      'bg-yellow-500/20 text-yellow-400'
                    }`}>
                      {order.status}
                    </span>
                  </div>
                  <div className="text-right">
                    <p className="text-white font-bold text-lg">${order.total?.toFixed(2)}</p>
                    <p className="text-gray-400 text-sm">{order.items?.length} items</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};