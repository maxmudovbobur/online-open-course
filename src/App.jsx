import React, { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { ShopPage } from './components/ShopPage';
import { CartPage } from './components/CartPage';
import { CheckoutPage } from './components/CheckoutPage';
import { CartSidebar } from './components/CartSidebar';
import { ProductModal } from './components/ProductModal';
import { LoginPage } from './components/LoginPage';
import { RegisterPage } from './components/RegisterPage';
import { AboutPage } from './components/AboutPage';
import { TeamPage } from './components/TeamPage';
import { ContactPage } from './components/ContactPage';
import { WishlistPage } from './components/WishlistPage';
import { useCart } from './hooks/useCart';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const { totalItems } = useCart();

  return (
    <div className="min-h-screen">
      {/* SHAFFOF BILDIRISHNOMA - SAYT FONIDA */}
      <Toaster 
        position="top-center" 
        toastOptions={{
          duration: 2000,
          style: {
            background: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(12px)',
            color: '#fff',
            border: '1px solid rgba(255,255,255,0.15)',
            borderRadius: '12px',
            padding: '12px 24px',
            fontSize: '14px',
            fontWeight: '500',
            marginTop: '80px',
            boxShadow: '0 8px 20px rgba(0,0,0,0.15)',
          },
          success: {
            iconTheme: { primary: '#10b981', secondary: '#fff' },
          },
          error: {
            iconTheme: { primary: '#ef4444', secondary: '#fff' },
          },
        }}
      />
      
      <Header onNavigate={setCurrentPage} currentPage={currentPage} onCartClick={() => setIsCartOpen(true)} totalItems={totalItems} />
      
      {currentPage === 'home' && <HomePage onNavigate={setCurrentPage} onQuickView={setSelectedProduct} />}
      {currentPage === 'shop' && <ShopPage onNavigate={setCurrentPage} onQuickView={setSelectedProduct} />}
      {currentPage === 'cart' && <CartPage onNavigate={setCurrentPage} />}
      {currentPage === 'checkout' && <CheckoutPage onNavigate={setCurrentPage} />}
      {currentPage === 'login' && <LoginPage onNavigate={setCurrentPage} />}
      {currentPage === 'register' && <RegisterPage onNavigate={setCurrentPage} />}
      {currentPage === 'about' && <AboutPage onNavigate={setCurrentPage} />}
      {currentPage === 'team' && <TeamPage />}
      {currentPage === 'contact' && <ContactPage />}
      {currentPage === 'wishlist' && <WishlistPage onNavigate={setCurrentPage} />}
      
      <Footer />
      <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} onNavigate={setCurrentPage} />
      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </div>
  );
}

export default App;