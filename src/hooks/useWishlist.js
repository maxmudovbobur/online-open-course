import { useState, useEffect, useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import toast from 'react-hot-toast';

export const useWishlist = () => {
  const [wishlist, setWishlist] = useLocalStorage('wishlist', []);
  const [wishlistCount, setWishlistCount] = useState(0);

  useEffect(() => {
    setWishlistCount(wishlist.length);
  }, [wishlist]);

  const addToWishlist = useCallback((product) => {
    setWishlist(prev => {
      const exists = prev.find(item => item.id === product.id);
      if (exists) {
        toast.error(`${product.name} already in wishlist`);
        return prev;
      }
      toast.success(`${product.name} added to wishlist ❤️`);
      return [...prev, product];
    });
  }, [setWishlist]);

  const removeFromWishlist = useCallback((id) => {
    setWishlist(prev => {
      const item = prev.find(item => item.id === id);
      if (item) toast.error(`${item.name} removed from wishlist`);
      return prev.filter(item => item.id !== id);
    });
  }, [setWishlist]);

  const isInWishlist = useCallback((id) => {
    return wishlist.some(item => item.id === id);
  }, [wishlist]);

  const clearWishlist = useCallback(() => {
    setWishlist([]);
    toast.success('Wishlist cleared');
  }, [setWishlist]);

  return {
    wishlist,
    wishlistCount,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    clearWishlist
  };
};