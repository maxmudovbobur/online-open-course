import { useState, useEffect, useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import toast from 'react-hot-toast';

export const useCart = () => {
  const [cart, setCart] = useLocalStorage('cart', []);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);
  const [coupon, setCoupon] = useState(null);
  const [shippingMethod, setShippingMethod] = useState('standard');

  // Shipping rates
  const shippingRates = {
    standard: { name: 'Standard Shipping', price: 5.99, days: '5-7 days' },
    express: { name: 'Express Shipping', price: 12.99, days: '2-3 days' },
    overnight: { name: 'Overnight Shipping', price: 24.99, days: '1 day' }
  };

  // Coupons list
  const couponsList = ['SAVE10', 'SAVE20', 'FREESHIP'];

  // Calculate totals
  useEffect(() => {
    const items = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
    const price = cart.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
    setTotalItems(items);
    setTotalPrice(price);
  }, [cart]);

  // Apply coupon
  const applyCoupon = useCallback((code) => {
    const upperCode = code.toUpperCase();
    if (upperCode === 'SAVE10') {
      setCoupon({ code: upperCode, discount: 10, type: 'percent' });
      toast.success('Coupon applied! 10% off');
      return true;
    } else if (upperCode === 'SAVE20') {
      setCoupon({ code: upperCode, discount: 20, type: 'percent' });
      toast.success('Coupon applied! 20% off');
      return true;
    } else if (upperCode === 'FREESHIP') {
      setCoupon({ code: upperCode, discount: 0, type: 'shipping' });
      toast.success('Free shipping applied!');
      return true;
    }
    toast.error('Invalid coupon code');
    return false;
  }, []);

  // Remove coupon
  const removeCoupon = useCallback(() => {
    setCoupon(null);
    toast.success('Coupon removed');
  }, []);

  // Update shipping
  const updateShipping = useCallback((method) => {
    setShippingMethod(method);
    toast.success(`Shipping updated to ${shippingRates[method]?.name}`);
  }, []);

  // Calculate discount
  const discountAmount = coupon?.type === 'percent' ? (totalPrice * coupon.discount) / 100 : 0;
  const shippingCost = coupon?.type === 'shipping' ? 0 : shippingRates[shippingMethod]?.price || 5.99;
  const isFreeShipping = totalPrice > 99 || coupon?.type === 'shipping';
  const finalShipping = isFreeShipping ? 0 : shippingCost;
  const taxAmount = (totalPrice - discountAmount) * 0.1;
  const finalTotal = totalPrice - discountAmount + finalShipping + taxAmount;

  // Cart summary
  const cartSummary = {
    subtotal: totalPrice.toFixed(2),
    discount: discountAmount.toFixed(2),
    shipping: finalShipping.toFixed(2),
    tax: taxAmount.toFixed(2),
    total: finalTotal.toFixed(2),
    couponApplied: coupon,
    shippingMethod: shippingMethod
  };

  const addToCart = useCallback((product, quantity = 1) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        toast.success(`Added more ${product.name} to cart! 🎉`);
        return prevCart.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      toast.success(`${product.name} added to cart! 🛒`);
      return [...prevCart, { ...product, quantity }];
    });
  }, [setCart]);

  const removeFromCart = useCallback((id) => {
    setCart(prevCart => {
      const item = prevCart.find(item => item.id === id);
      if (item) toast.error(`${item.name} removed`);
      return prevCart.filter(item => item.id !== id);
    });
  }, [setCart]);

  const updateQuantity = useCallback((id, quantity) => {
    if (quantity < 1) {
      removeFromCart(id);
      return;
    }
    setCart(prevCart =>
      prevCart.map(item => item.id === id ? { ...item, quantity } : item)
    );
  }, [setCart, removeFromCart]);

  const clearCart = useCallback(() => {
    setCart([]);
    toast.success('Cart cleared!');
  }, [setCart]);

  return {
    cart,
    totalItems,
    totalPrice,
    subtotal: totalPrice,
    discount: discountAmount,
    shipping: finalShipping,
    tax: taxAmount,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    applyCoupon,
    removeCoupon,
    updateShipping,
    cartSummary,
    shippingRates,
    couponsList
  };
};