import { useState, useEffect, useCallback } from 'react';

export const useLocalStorage = (key, initialValue) => {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.log(error);
      return initialValue;
    }
  });

  const setValue = useCallback((value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
      
      // REAL-TIME SYNC - barcha komponentlarga xabar berish
      window.dispatchEvent(new CustomEvent('localStorageChange', {
        detail: { key, newValue: valueToStore }
      }));
    } catch (error) {
      console.log(error);
    }
  }, [key, storedValue]);

  // Boshqa komponentlardagi o'zgarishlarni kuzatish
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.detail && e.detail.key === key) {
        setStoredValue(e.detail.newValue);
      }
    };
    
    const handleNativeStorage = (e) => {
      if (e.key === key) {
        try {
          const newValue = e.newValue ? JSON.parse(e.newValue) : initialValue;
          setStoredValue(newValue);
        } catch (error) {
          console.log(error);
        }
      }
    };
    
    window.addEventListener('localStorageChange', handleStorageChange);
    window.addEventListener('storage', handleNativeStorage);
    
    return () => {
      window.removeEventListener('localStorageChange', handleStorageChange);
      window.removeEventListener('storage', handleNativeStorage);
    };
  }, [key, initialValue]);

  return [storedValue, setValue];
};